# Рецепт агента-подготовителя: вход для реального аудита 41→43→47→44→49→48

Готовая карта входов: [manifest.json](manifest.json) (схема `arc-loop-semantic-progress.input` v1, `sourceRoot` = `VanDalkvist/arc-loop@68211443aa8c162be7143e63bdedf9f4c06ed3e9`). Это точка входа для реального уже выполненного детерминированного аудита; готового смыслового ответа (матрицы/выводов) в комплекте нет, архив не копируется, новый сбор не выполняется, разметка событий владельцем не нужна.

## Что нужно подготовителю

- Локальный checkout `VanDalkvist/arc-loop`, содержащий коммит `68211443aa8c162be7143e63bdedf9f4c06ed3e9` (проверяется через `git cat-file -t`).
- Этот репозиторий (`VanDalkvist/arc-loop-audit`) с файлом `docs/research/2026-12-29/semantic-progress-skill/real-audit-input/manifest.json`.
- Ничего больше: ни SQLite, ни живого проекта, ни сети, ни новых измерений, ни копирования файлов arc-loop в audit.

Путь checkout в Git не хранится. Его передаёт вызывающий в момент чтения:

```sh
export ARC_LOOP_CHECKOUT=/path/to/arc-loop   # любой локальный checkout с нужным коммитом
```

## Шаг 1. Проверить закреплённую ревизию

```sh
REV=68211443aa8c162be7143e63bdedf9f4c06ed3e9
git -C "$ARC_LOOP_CHECKOUT" cat-file -t "$REV"      # должно быть: commit
```

## Шаг 2. Проверить и воспроизвести карту входа

Из корня `arc-loop-audit` выполнить блок; он проверяет схему, `sourceRoot`, все 196 путей через `git cat-file`, полноту нативных файлов шести арок через `git ls-tree`, разрешение всех адресов `deterministicAudit` в объектах закреплённой ревизии, отсутствие исключённых готовых ответов и печатает SHA-256 манифеста:

```sh
ARC_LOOP_CHECKOUT="$ARC_LOOP_CHECKOUT" node --input-type=module <<'NODE'
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const CHECKOUT = process.env.ARC_LOOP_CHECKOUT;
if (!CHECKOUT) throw new Error("ARC_LOOP_CHECKOUT is not set");
const REV = "68211443aa8c162be7143e63bdedf9f4c06ed3e9";
const MP = "docs/research/2026-12-29/semantic-progress-skill/real-audit-input/manifest.json";
const raw = readFileSync(MP, "utf8");
const m = JSON.parse(raw);
const git = (...a) => execFileSync("git", ["-C", CHECKOUT, ...a], { encoding: "utf8" }).trim();
const fail = (msg) => { throw new Error("CHECK FAILED: " + msg); };
if (git("rev-parse", REV + "^{commit}") !== REV) fail("checkout does not contain pinned revision");
if (m.schema !== "arc-loop-semantic-progress.input" || m.schemaVersion !== 1) fail("schema");
if (m.sourceRoot?.kind !== "git-checkout" || m.sourceRoot?.repository !== "VanDalkvist/arc-loop" || m.sourceRoot?.revision !== REV) fail("sourceRoot");
if (/\/(?:Users|home)\//.test(raw)) fail("personal absolute path in manifest");
if (m.deterministicAudit?.status !== "completed") fail("audit status");
const labels = m.comparableArcs.order.map(x => x.label);
if (JSON.stringify(labels) !== JSON.stringify(["arc-000041","arc-000043","arc-000047","arc-000044","arc-000049","arc-000048"])) fail("comparable arc order");
for (const need of ["arc-000039","arc-000040","arc-000046","arc-000050","pi-durable-audit","arc-loop-audit"]) if (!m.comparableArcs.excluded.some(x => x.label === need)) fail("missing excluded " + need);
const excludedAnswerPatterns = ["semantic-audit-core.md","semantic-progress-dot-map.md","product-progress-map.md","product-progress-map.json","semantic-reader-experiment/","audit-from-metrics-to-product-meaning.md","session-audit-independent-validity.md","agent-bottleneck-transitions."];
const seen = new Set();
for (const s of m.sources) {
  if (!s.path || s.path.startsWith("/") || s.path.includes("..") || /^[a-z]+:/i.test(s.path)) fail("bad source path " + s.path);
  if (seen.has(s.path)) fail("duplicate source " + s.path);
  seen.add(s.path);
  if (excludedAnswerPatterns.some(p => s.path.includes(p))) fail("excluded answer document in allowlist: " + s.path);
  git("cat-file", "-e", REV + ":" + s.path);
}
const nativeFromGit = git("ls-tree", "-r", "--name-only", REV, "--", ".arc-loop/arcs/arc-000041", ".arc-loop/arcs/arc-000043", ".arc-loop/arcs/arc-000047", ".arc-loop/arcs/arc-000044", ".arc-loop/arcs/arc-000049", ".arc-loop/arcs/arc-000048").split("\n").filter(Boolean).sort();
const nativeInManifest = m.sources.filter(s => s.kind === "native-arc").map(s => s.path).sort();
if (JSON.stringify(nativeFromGit) !== JSON.stringify(nativeInManifest)) fail("native arc file list differs from git ls-tree");
function resolveAddress(addr) {
  const [p, frag] = addr.split("#");
  if (p !== "manifest.json" && !seen.has(p)) fail("address path not in sources: " + addr);
  let content = p === "manifest.json" ? raw : git("show", REV + ":" + p);
  if (!frag) return;
  if (frag.startsWith("/")) {
    let cur = JSON.parse(content);
    for (const part of frag.slice(1).split("/")) { if (cur == null) fail("pointer missing " + addr); cur = cur[Array.isArray(cur) ? Number(part) : part]; }
    if (cur === undefined) fail("pointer missing " + addr);
  } else if (!content.includes(frag)) fail("locator missing " + addr);
}
for (const r of m.deterministicAudit.results) {
  if (!r.id || !r.definition || !r.unit || !r.scope || !r.origin || !r.address || !r.limits) fail("incomplete result " + r.id);
  resolveAddress(r.address);
}
for (const n of m.deterministicAudit.negativeCases) resolveAddress(n.address);
if (!m.promise?.criteria?.length || !m.promise?.source) fail("promise incomplete");
const counts = {};
for (const s of m.sources) counts[s.kind] = (counts[s.kind] || 0) + 1;
console.log(JSON.stringify({ ok: true, revision: REV, manifestSha256: createHash("sha256").update(raw).digest("hex"), sources: m.sources.length, kinds: counts, results: m.deterministicAudit.results.length, negativeCases: m.deterministicAudit.negativeCases.length }));
NODE
```

Воспроизводимость подготовки: список нативных файлов восстанавливается из `git ls-tree` закреплённой ревизии; списки Vision-записей и исследовательских/детерминированных артефактов фиксированы явно в манифесте; команда выше дважды подряд даёт один и тот же SHA-256 манифеста и `ok:true` без обращений к Сети и без копирования архива. Фактический прогон и хеш — в [verification.md](verification.md).

## Шаг 3. Как передать вход читателю (совместимо с manifest)

Читатель получает навык (`skills/arc-loop-semantic-progress/SKILL.md` + `references/input-contract.md`), путь к `manifest.json` и локальный путь checkout:

```text
Ты — свежий независимый читатель без истории. Ничего не собирай, не пересчитывай, не запускай команды.
Прочитай навык skills/arc-loop-semantic-progress/SKILL.md и references/input-contract.md.
Вход: docs/research/2026-12-29/semantic-progress-skill/real-audit-input/manifest.json.
У манифеста есть sourceRoot: VanDalkvist/arc-loop@68211443aa8c162be7143e63bdedf9f4c06ed3e9.
Локальный checkout этого sourceRoot: $ARC_LOOP_CHECKOUT. Открывай только manifest.json и файлы, перечисленные в его sources, относительно корня этого checkout.
Не открывай другие файлы (включая готовые смысловые разборы/синтезы, plan/oracle/result, историю чата, память, веб, БД) и не запускай команды.
Верни отчёт строго по разделу «Обязательный вывод» навыка: сначала одна матрица, затем разделы 2–6 с тегами [F]/[I]/[D]/[A]/[U] и точными адресами из sources. В конце перечисли открытые файлы.
```

Читатель цитирует адреса как пути из `sources` (от корня checkout), например `.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/plan.json#/goal` или `docs/research/2026-12-29/plugin-audit-replay/producer-page-check.json#/legacyAB`; абсолютные локальные пути в отчёт не пишутся.

## Что исключено из входа (готовый ответ)

В закреплённой ревизии есть готовые смысловые разборы и синтезы; они намеренно не входят в `sources` и запрещены читателю:

- `docs/research/2026-12-29/semantic-audit-core.md` (итоговая матрица 8×6 и выводы);
- `docs/research/2026-12-29/semantic-progress-dot-map.md`, `product-progress-map.md`, `product-progress-map.json`;
- `docs/research/2026-12-29/semantic-reader-experiment/`;
- `docs/research/2026-12-29/audit-from-metrics-to-product-meaning.md`;
- `docs/research/2026-12-29/session-audit-independent-validity.md`;
- `docs/research/2026-12-29/agent-bottleneck-transitions.*`.

Вход содержит только первичные записи, прошлые аудит-свидетельства 26–28 декабря, выполненные детерминированные артефакты `plugin-audit-replay` и нейтральные агрегаты в `deterministicAudit`. Ручной разметки событий владельцем нет: перечисление источников файловое (196 путей), а строки матрицы читатель выводит сам из `promise` (Vision v44) и свидетельств.

## Пределы

- Это вход для чтения, а не новый прогон аудита: никакие измерения не запускаются, ревизия не меняется.
- Манифест перечисляет только файлы; он не гарантирует, что читатель не прочтёт посторонние файлы (соблюдение — на самоотчёте читателя).
- Готовый ответ на реальных шести арках этим рецептом не создаётся и не проверялся; рецепт лишь даёт воспроизводимую точку входа для такого чтения.
- `sourceRoot.path` намеренно не хранится в Git; без передачи локального пути checkout читатель не сможет открыть источники.
