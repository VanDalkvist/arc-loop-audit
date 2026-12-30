// Developer-only operator wrapper over the installed verified Pi Durable Audit
// CLI: fetches all bounded pages for explicitly named threads from one frozen
// snapshot, validates each page with the producer decoder, and composes the
// logical audit in memory. No live discovery, no raw printing to stdout.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { decodeAtifAuditDocument } from 'pi-durable-audit/schema';
import { composePagedAudit } from 'pi-durable-audit/compose';

function parseArgs(argv) {
  const args = { threads: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith('--')) throw new Error('UNKNOWN_ARGUMENT');
    const key = token.slice(2);
    const value = argv[i + 1];
    if (value === undefined) throw new Error('MISSING_VALUE');
    if (key === 'thread') args.threads.push(value);
    else args[key] = value;
    i += 1;
  }
  return args;
}

function safeDecode(text) {
  const decoded = decodeAtifAuditDocument(text);
  if (!decoded.ok) throw new Error('ATIF_DECODE_FAILED');
  return decoded.document.audit;
}

export function main(argv, { stdout = process.stdout } = {}) {
  try {
    const args = parseArgs(argv);
    for (const key of ['snapshot', 'producer', 'out-dir']) if (!args[key]) throw new Error('MISSING_ARGUMENT');
    if (!args.threads.length) throw new Error('MISSING_THREAD');
    const outDir = resolve(args['out-dir']);
    mkdirSync(outDir, { recursive: true, mode: 0o700 });
    const producerCli = join(resolve(args.producer), 'modules/cli/bin.mjs');
    const summaries = [];
    for (const spec of args.threads) {
      const [thread, role = 'unknown'] = spec.split(':');
      if (!/^\d+$/u.test(thread) || !['main', 'reviewer', 'worker', 'unknown'].includes(role)) throw new Error('INVALID_THREAD_SPEC');
      const pages = [];
      let continuation = null;
      for (let pageIndex = 1; pageIndex <= 64; pageIndex += 1) {
        const cliArgs = [producerCli, 'audit'];
        if (continuation) cliArgs.push('--continuation', continuation);
        else cliArgs.push('--paged');
        cliArgs.push('--snapshot', resolve(args.snapshot), '--thread', thread, '--role', thread + '=' + role, '--max-threads', '1', '--max-entries-per-thread', '500', '--max-tasks-per-thread', '512');
        let output;
        try {
          output = execFileSync(process.execPath, cliArgs, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
        } catch {
          throw new Error('PRODUCER_AUDIT_FAILED');
        }
        const audit = safeDecode(output);
        const filename = 'thread-' + thread + '-page-' + String(pageIndex).padStart(3, '0') + '.atif.jsonl';
        writeFileSync(join(outDir, filename), output, { mode: 0o600 });
        pages.push({ filename, audit });
        continuation = audit.paging?.continuation ?? null;
        if (!continuation) break;
        if (pageIndex === 64 && continuation) throw new Error('PAGE_LIMIT_EXCEEDED');
      }
      const composed = pages.length === 1 && !pages[0].audit.paging ? pages[0].audit : composePagedAudit(pages.map(page => page.audit)).audit;
      const threadFacts = composed.threads.find(item => item.id === thread);
      writeFileSync(join(outDir, 'thread-' + thread + '-composed.json'), JSON.stringify(composed, null, 2) + '\n', { mode: 0o600 });
      summaries.push({ thread, role, pages: pages.length, files: pages.map(page => page.filename), entries: threadFacts?.entries?.length ?? 0, entryRange: threadFacts?.entries?.length ? [threadFacts.entries[0].id, threadFacts.entries.at(-1).id] : null, completeness: threadFacts?.completeness ?? 'unknown', paging: composed.paging ?? null, sourceSha256: composed.source?.inputSha256 ?? null });
    }
    writeFileSync(join(outDir, 'manifest.json'), JSON.stringify({ threads: summaries }, null, 2) + '\n', { mode: 0o600 });
    stdout.write(JSON.stringify({ threads: summaries.map(item => ({ thread: item.thread, role: item.role, pages: item.pages, entries: item.entries, entryRange: item.entryRange, completeness: item.completeness, sourceSha256: item.sourceSha256 })) }) + '\n');
    return 0;
  } catch (error) {
    stdout.write(JSON.stringify({ error: error?.message && /^[A-Z_]+$/u.test(error.message) ? error.message : 'ATIF_EXPORT_FAILED' }) + '\n');
    return 1;
  }
}
