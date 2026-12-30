export const REQUIRED_EXPORTS = Object.freeze({
  "./arc-loop-tools": "./tools.json",
  "./sensor": "./modules/project-tool/index.mjs",
  "./evidence-binding": "./modules/project-tool/evidence-binding.mjs",
  "./report": "./modules/report/index.mjs",
  "./semantic-result": "./modules/semantic-result/index.mjs",
  "./semantic-result/result-v1.schema.json": "./modules/semantic-result/result-v1.schema.json",
  "./semantic-result/result-v2.schema.json": "./modules/semantic-result/result-v2.schema.json",
  "./semantic-result/result-v3.schema.json": "./modules/semantic-result/result-v3.schema.json",
  "./semantic-result/capability-registry-v1.schema.json": "./modules/semantic-result/capability-registry-v1.schema.json",
  "./semantic-result/domain-map-v1.schema.json": "./modules/semantic-result/domain-map-v1.schema.json",
  "./reconciliation": "./modules/reconciliation/index.mjs",
});

const ALLOWED_DEPENDENCIES = new Set(["effect"]);
const ALLOWED_PEER_DEPENDENCIES = new Set(["pi-durable-audit"]);

const FORBIDDEN_FILE_PATTERNS = [
  /(^|\/)node_modules(\/|$)/,
  /(^|\/)\.arc-loop(\/|$)/,
  /(^|\/)test(\/|$)/i,
  /(^|\/)tests(\/|$)/i,
  /(^|\/)fixtures?(\/|$)/i,
  /\.test\.(?:mjs|js|ts)$/,
  /\.(?:sqlite|sqlite3|db|wal|shm)$/i,
  /\.(?:tgz|log|env)$/i,
  /(^|\/)private(\/|$)/,
  /(^|\/)docs(\/|$)/,
];

export function isRuntimeFileAllowed(path) {
  return typeof path === "string" && path.length > 0 && !path.startsWith("/") && !path.includes("..") &&
    !FORBIDDEN_FILE_PATTERNS.some((pattern) => pattern.test(path));
}

export function validatePackageManifest(packageJson) {
  const issues = [];
  if (!packageJson || typeof packageJson !== "object" || Array.isArray(packageJson)) return ["package:EXPECTED_OBJECT"];
  if (packageJson.name !== "@arc-loop/audit") issues.push("package.name:EXPECTED_@arc-loop/audit");
  if (typeof packageJson.version !== "string" || !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(packageJson.version)) {
    issues.push("package.version:EXPECTED_SEMVER");
  }
  if (packageJson.type !== "module") issues.push("package.type:EXPECTED_MODULE");
  if (packageJson.private !== true) issues.push("package.private:EXPECTED_TRUE");
  if (!packageJson.engines || typeof packageJson.engines.node !== "string") issues.push("package.engines.node:MISSING");
  if (packageJson.dependencies !== undefined) {
    if (typeof packageJson.dependencies !== "object" || Array.isArray(packageJson.dependencies)) {
      issues.push("package.dependencies:EXPECTED_OBJECT");
    } else {
      for (const name of Object.keys(packageJson.dependencies)) {
        if (!ALLOWED_DEPENDENCIES.has(name)) issues.push(`package.dependencies:${name}:NOT_ALLOWED`);
      }
    }
  }
  if (packageJson.peerDependencies !== undefined) {
    if (typeof packageJson.peerDependencies !== "object" || Array.isArray(packageJson.peerDependencies)) {
      issues.push("package.peerDependencies:EXPECTED_OBJECT");
    } else {
      for (const name of Object.keys(packageJson.peerDependencies)) {
        if (!ALLOWED_PEER_DEPENDENCIES.has(name)) {
          issues.push(`package.peerDependencies:${name}:NOT_ALLOWED`);
        }
      }
      if (!Object.hasOwn(packageJson.peerDependencies, "pi-durable-audit")) {
        issues.push("package.peerDependencies:pi-durable-audit:REQUIRED");
      }
    }
  }
  for (const key of [
    "devDependencies",
    "optionalDependencies",
    "bundleDependencies",
    "workspaces",
  ]) {
    const value = packageJson[key];
    if (value !== undefined) {
      const empty = Array.isArray(value) ? value.length === 0 : typeof value === "object" && Object.keys(value).length === 0;
      if (!empty) issues.push(`package.${key}:MUST_BE_EMPTY`);
    }
  }
  if (!packageJson.exports || typeof packageJson.exports !== "object") {
    issues.push("package.exports:MISSING");
  } else {
    for (const [key, target] of Object.entries(REQUIRED_EXPORTS)) {
      if (packageJson.exports[key] !== target) issues.push(`package.exports[${key}]:EXPECTED_${target}`);
    }
    for (const key of Object.keys(packageJson.exports)) {
      if (!(key in REQUIRED_EXPORTS)) issues.push(`package.exports[${key}]:UNEXPECTED_EXPORT`);
    }
  }
  if (!Array.isArray(packageJson.files) || packageJson.files.length === 0) {
    issues.push("package.files:EXPECTED_NON_EMPTY_ARRAY");
  } else {
    const seen = new Set();
    for (const file of packageJson.files) {
      if (typeof file !== "string" || seen.has(file)) issues.push(`package.files:${String(file)}:DUPLICATE_OR_INVALID`);
      seen.add(file);
      if (!isRuntimeFileAllowed(file)) issues.push(`package.files:${file}:NOT_ALLOWED`);
    }
    const required = new Set(Object.values(REQUIRED_EXPORTS).slice(1));
    required.add("tools.json");
    for (const target of required) {
      const relative = target.startsWith("./") ? target.slice(2) : target;
      if (!packageJson.files.includes(relative)) issues.push(`package.files:MISSING_${relative}`);
    }
  }
  return issues;
}

export function validatePackedFileList(files, packageJson) {
  const issues = [];
  if (!Array.isArray(files)) return ["pack.files:EXPECTED_ARRAY"];
  const paths = files.map((entry) => (typeof entry === "string" ? entry : entry?.path));
  const allowed = new Set([...(packageJson.files ?? []), "package.json", "README.md", "LICENSE"]);
  const seen = new Set();
  for (let index = 0; index < files.length; index += 1) {
    const path = paths[index];
    if (typeof path !== "string" || path.length === 0) {
      issues.push(`pack.files[${index}]:INVALID_PATH`);
      continue;
    }
    if (seen.has(path)) issues.push(`pack.files:${path}:DUPLICATE`);
    seen.add(path);
    if (!allowed.has(path)) issues.push(`pack.files:${path}:NOT_IN_ALLOWLIST`);
    if (!isRuntimeFileAllowed(path) && path !== "package.json" && path !== "README.md" && path !== "LICENSE") {
      issues.push(`pack.files:${path}:FORBIDDEN_PATTERN`);
    }
  }
  for (const required of packageJson.files ?? []) {
    if (!seen.has(required)) issues.push(`pack.files:MISSING_${required}`);
  }
  for (const required of ["package.json", "README.md"]) {
    if (!seen.has(required)) issues.push(`pack.files:MISSING_${required}`);
  }
  return issues;
}

const FORBIDDEN_BYTES = [
  { name: "SQLite header", pattern: Buffer.from("SQLite format 3\0", "utf8") },
  { name: "PEM private key", pattern: Buffer.from("-----BEGIN ", "utf8") },
  { name: "personal user path", pattern: /\/(?:Users|home)\/[A-Za-z0-9._-]+\// },
  { name: "test canary marker", pattern: /CANARY_[A-Z0-9_]{4,}/ },
];

export function scanPackedTextFiles(entries) {
  const findings = [];
  for (const entry of entries) {
    const bytes = Buffer.isBuffer(entry.bytes) ? entry.bytes : Buffer.from(entry.bytes);
    for (const rule of FORBIDDEN_BYTES) {
      const hit = rule.pattern instanceof RegExp ? rule.pattern.test(bytes.toString("utf8")) : bytes.includes(rule.pattern);
      if (hit) findings.push({ path: entry.path, rule: rule.name });
    }
  }
  return findings;
}
