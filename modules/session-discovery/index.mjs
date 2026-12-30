// Developer-only read-only operator aid: scans an explicitly supplied frozen
// SQLite(+WAL) snapshot through the public Pi Durable SDK and emits safe metadata
// candidates for a target Arc number. No raw text, reasoning, system prompt or
// tool payload is emitted; matching reads user-message text locally only.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';

export const sha256File = path => createHash('sha256').update(readFileSync(path)).digest('hex');

async function importFrom(sdkModules, name, subpath) {
  const dir = join(sdkModules, '@earendil-works', name);
  const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
  const entry = pkg.exports?.[subpath] ?? pkg.exports?.['.'];
  const target = typeof entry === 'string' ? entry : (entry?.import?.default ?? entry?.import ?? entry?.default);
  if (typeof target !== 'string') throw new Error('SDK_EXPORT_NOT_FOUND');
  return import(pathToFileURL(join(dir, target)).href);
}

export async function openSdk(sdkModules) {
  const [chord, chordContext, chordSqlite, durable, durableStore, ai] = await Promise.all([
    importFrom(sdkModules, 'chord', '.'),
    importFrom(sdkModules, 'chord', './context'),
    importFrom(sdkModules, 'chord', './sqlite/node'),
    importFrom(sdkModules, 'pi-durable', '.'),
    importFrom(sdkModules, 'pi-durable', './storage/store'),
    importFrom(sdkModules, 'pi-ai', '.')
  ]);
  return {
    openNodeSqliteDatabase: chordSqlite.openNodeSqliteDatabase,
    openStore: chord.openStore,
    sqliteBackend: chord.sqliteBackend,
    context: chordContext.BACKGROUND_CONTEXT,
    Harness: durable.Harness,
    createRegistry: durable.createRegistry,
    StoreStorage: durableStore.StoreStorage,
    createModels: ai.createModels
  };
}

export function arcPattern(arcNumber) {
  const n = String(Number(arcNumber));
  if (!/^[1-9][0-9]*$/u.test(n)) throw new Error('INVALID_ARC_NUMBER');
  return new RegExp('(?:arc[-_ ]?0*' + n + '\\b|arc' + n + '\\b|арк[аиу]?\\s*0*' + n + '\\b|' + n + '[- ]?(?:й|я|ю|ей)?\\s*арк)', 'iu');
}

export function userTextOf(entry) {
  const messages = Array.isArray(entry?.model) ? entry.model : entry?.model ? [entry.model] : [];
  const parts = [];
  for (const message of messages) {
    if (message?.role !== 'user') continue;
    if (typeof message.content === 'string') parts.push(message.content);
    else if (Array.isArray(message.content)) for (const part of message.content) if (part?.type === 'text' && typeof part.text === 'string') parts.push(part.text);
  }
  return parts.join('\n');
}

export function safeAuthor(author) {
  if (!author || typeof author !== 'object') return null;
  return {
    kind: typeof author.kind === 'string' ? author.kind : null,
    conversation: author.conversation != null ? String(author.conversation) : null,
    name: typeof author.name === 'string' ? author.name : null,
    main: author.main === true,
    outcome: typeof author.outcome === 'string' ? author.outcome : null
  };
}

export async function discoverConversations({ snapshotPath, sdkModules, arcNumber, extraQuery = null, maxEntriesPerPage = 500 }) {
  const sdk = await openSdk(sdkModules);
  const ctx = sdk.context;
  const db = await sdk.openNodeSqliteDatabase(snapshotPath, { mode: 'read-only' });
  const store = await sdk.openStore(sdk.sqliteBackend(db), ctx);
  const storage = await sdk.StoreStorage.open(store, 'pi.harness.durable', ctx);
  const harness = await sdk.Harness.open(storage, { models: sdk.createModels(), registry: sdk.createRegistry(), readOnly: true }, ctx);
  try {
    const records = [];
    let cursor;
    do {
      const page = await storage.scanConversations({ order: 'ascending' }, 500, cursor, ctx);
      records.push(...page.items);
      cursor = page.next;
    } while (cursor !== undefined);
    const arcRe = arcPattern(arcNumber);
    const extra = extraQuery ? new RegExp(extraQuery, 'iu') : null;
    const conversations = [];
    for (const record of records) {
      const conversation = await harness.conversation(record.id, ctx);
      if (!conversation) continue;
      let entryCursor;
      const entries = [];
      do {
        const page = await conversation.entries({ order: 'ascending' }, maxEntriesPerPage, entryCursor, ctx);
        entries.push(...page.items);
        entryCursor = page.next;
      } while (entryCursor !== undefined);
      const kinds = {};
      const authors = new Map();
      const taskIds = new Set();
      const hits = [];
      let inputCount = 0;
      let arcHits = 0;
      for (const entry of entries) {
        kinds[entry.kind] = (kinds[entry.kind] ?? 0) + 1;
        if (entry.byTaskId != null) taskIds.add(String(entry.byTaskId));
        if (entry.kind !== 'pi.harness.input') continue;
        inputCount += 1;
        const author = safeAuthor(entry.data?.author);
        if (author) authors.set(JSON.stringify(author), author);
        const text = userTextOf(entry);
        const arcMatch = arcRe.test(text);
        const extraMatch = extra ? extra.test(text) : false;
        if (arcMatch || extraMatch) {
          if (arcMatch) arcHits += 1;
          if (hits.length < 40) hits.push({ entryId: String(entry.id), author, arc: arcMatch, extra: extraMatch, textLength: text.length });
        }
      }
      conversations.push({
        id: String(record.id),
        parentConversationId: record.parent?.conversationId != null ? String(record.parent.conversationId) : null,
        ownerConversationId: record.owner?.conversationId != null ? String(record.owner.conversationId) : null,
        ownerTaskId: record.owner?.taskId != null ? String(record.owner.taskId) : null,
        entryCount: entries.length,
        entryRange: entries.length ? [String(entries[0].id), String(entries.at(-1).id)] : null,
        kinds,
        inputCount,
        authors: [...authors.values()],
        taskIds: [...taskIds].sort(),
        arcHits,
        hits
      });
    }
    return { snapshotId: sha256File(snapshotPath), arcNumber: String(Number(arcNumber)), conversationCount: records.length, conversations };
  } finally {
    await harness.close(ctx);
    await storage.close(ctx);
    await store.close(ctx);
    await db.close();
  }
}
