import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const productFiles = ["index.mjs", "schema.mjs"];

test("semantics product modules have no Pi, SQLite, shell, fs, network, path discovery or Arc Loop core imports", () => {
  const allowedSpecifiers = new Set([
    "node:crypto",
    "effect",
    "pi-durable-audit/schema",
    "./schema.mjs",
  ]);
  for (const file of productFiles) {
    const source = readFileSync(join(here, file), "utf8");
    const imports = [...source.matchAll(/^\s*import(?:[\s\S]*?)\s+from\s+["']([^"']+)["']/gm)].map(
      (match) => match[1],
    );
    for (const specifier of imports) {
      assert.ok(allowedSpecifiers.has(specifier), `${file}: unexpected import ${specifier}`);
    }
    for (const pattern of [
      /node:fs/u,
      /node:child_process/u,
      /node:sqlite/u,
      /node:net/u,
      /node:http/u,
      /@earendil/u,
      /better-sqlite/u,
      /\.sqlite/u,
      /\.arc-loop/u,
      /projectSnapshot/u,
      /arc-loop-audit\.snapshot/u,
      /arc-loop-audit\.projection/u,
      /\bfetch\s*\(/u,
      /process\.env/u,
      /Date\.now/u,
      /Math\.random/u,
      /\bappendFile/u,
      /\bwriteFile/u,
      /console\.log/u,
    ]) {
      assert.equal(pattern.test(source), false, `${file}: forbidden pattern ${pattern}`);
    }
  }
});

test("semantics product modules do not import tests, fixtures or report/sensor modules", () => {
  for (const file of productFiles) {
    const source = readFileSync(join(here, file), "utf8");
    assert.equal(/fixtures|\.test\./u.test(source), false, `${file}: references tests/fixtures`);
    assert.equal(/\.\.\/report|\.\.\/project-tool/u.test(source), false, `${file}: references report/sensor`);
  }
});
