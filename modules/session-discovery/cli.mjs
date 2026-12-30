// Developer-only discovery CLI over one explicitly supplied frozen snapshot.
// Copies main+WAL to a private temp directory, reads through public SDK only and
// writes safe candidate metadata; never prints message text.
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { discoverConversations, sha256File } from './index.mjs';

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith('--')) throw new Error('UNKNOWN_ARGUMENT');
    const key = token.slice(2);
    const value = argv[i + 1];
    if (value === undefined || value.startsWith('--')) throw new Error('MISSING_VALUE');
    out[key] = value;
    i += 1;
  }
  return out;
}

export async function main(argv, { stdout = process.stdout } = {}) {
  let temp = null;
  try {
    const args = parseArgs(argv);
    for (const key of ['snapshot', 'sdk-modules', 'arc', 'out']) if (!args[key]) throw new Error('MISSING_ARGUMENT');
    const source = resolve(args.snapshot);
    const beforeMain = sha256File(source);
    const wal = source + '-wal';
    let beforeWal = null;
    try { beforeWal = sha256File(wal); } catch {}
    temp = mkdtempSync(join(tmpdir(), 'arc-audit-discovery-'));
    const copy = join(temp, 'snapshot.sqlite');
    copyFileSync(source, copy);
    if (beforeWal) copyFileSync(wal, copy + '-wal');
    const result = await discoverConversations({ snapshotPath: copy, sdkModules: resolve(args['sdk-modules']), arcNumber: args.arc, extraQuery: args.query ?? null });
    const afterMain = sha256File(source);
    let afterWal = null;
    try { afterWal = sha256File(wal); } catch {}
    if (beforeMain !== afterMain || beforeWal !== afterWal) throw new Error('SNAPSHOT_CHANGED');
    const output = { ...result, source: { mainSha256: beforeMain, walSha256: beforeWal, walIncluded: beforeWal !== null } };
    const outPath = resolve(args.out);
    mkdirSync(dirname(outPath), { recursive: true, mode: 0o700 });
    writeFileSync(outPath, JSON.stringify(output, null, 2) + '\n', { mode: 0o600 });
    const ranked = result.conversations.filter(item => item.arcHits > 0).sort((a, b) => b.arcHits - a.arcHits || Number(a.id) - Number(b.id)).slice(0, 20);
    stdout.write(JSON.stringify({ arcNumber: result.arcNumber, conversationCount: result.conversationCount, hits: ranked.map(item => ({ id: item.id, arcHits: item.arcHits, entries: item.entryCount, owners: item.authors.map(author => author.name ?? author.kind) })) }) + '\n');
    return 0;
  } catch (error) {
    stdout.write(JSON.stringify({ error: error?.message && /^[A-Z_]+$/u.test(error.message) ? error.message : 'DISCOVERY_FAILED' }) + '\n');
    return 1;
  } finally {
    if (temp) rmSync(temp, { recursive: true, force: true });
  }
}
