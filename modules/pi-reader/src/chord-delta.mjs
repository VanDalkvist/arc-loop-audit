const RESERVED = new Set(["__proto__", "constructor", "prototype"]);
const MAX_SPLICE_ITEMS = 100_000;

function fail() {
  throw new Error("invalid chord delta");
}

function safePath(path, nonEmpty) {
  if (!Array.isArray(path)) fail();
  if (nonEmpty && path.length === 0) fail();
  for (const segment of path) {
    if (typeof segment === "string") {
      if (RESERVED.has(segment)) fail();
    } else if (!(Number.isInteger(segment) && segment >= 0)) {
      fail();
    }
  }
  return path;
}

function isObj(value) {
  return value !== null && typeof value === "object";
}

function resolve(root, path) {
  let node = root;
  for (const segment of path) {
    if (!isObj(node)) fail();
    if (Array.isArray(node) && typeof segment !== "number") fail();
    if (!Object.hasOwn(node, segment)) fail();
    node = node[segment];
  }
  if (!isObj(node)) fail();
  return node;
}

function validateOp(op) {
  if (!Array.isArray(op) || op.length === 0) fail();
  switch (op[0]) {
    case "r":
      if (op.length !== 2) fail();
      return;
    case "s":
      if (op.length !== 3) fail();
      safePath(op[1], true);
      return;
    case "d":
      if (op.length !== 2) fail();
      safePath(op[1], true);
      return;
    case "a":
      if (op.length !== 3 || typeof op[2] !== "string") fail();
      safePath(op[1], true);
      return;
    case "t":
      if (op.length !== 3 || !Number.isInteger(op[2]) || op[2] < 0) fail();
      safePath(op[1], true);
      return;
    case "p":
      if (op.length !== 5) fail();
      safePath(op[1], false);
      if (!Number.isInteger(op[2]) || op[2] < 0 || !Number.isInteger(op[3]) || op[3] < 0) fail();
      if (!Array.isArray(op[4]) || op[4].length > MAX_SPLICE_ITEMS) fail();
      return;
    case "m":
      if (op.length !== 3) fail();
      safePath(op[1], false);
      if (!Array.isArray(op[2])) fail();
      {
        const seen = new Uint8Array(op[2].length);
        for (const index of op[2]) {
          if (!Number.isInteger(index) || index < 0 || index >= op[2].length || seen[index] !== 0) fail();
          seen[index] = 1;
        }
      }
      return;
    default:
      fail();
  }
}

/**
 * Applies decoded Chord delta operations to a JSON value (the format stored in chord_revisions).
 * Guards prototype-pollution paths and sparse array growth; never evaluates input.
 */
export function applyChordDelta(target, ops) {
  if (!Array.isArray(ops)) fail();
  let root = target;
  for (const op of ops) {
    validateOp(op);
    if (op[0] === "r") {
      root = op[1];
      continue;
    }
    const path = op[1];
    if (op[0] === "p") {
      const array = path.length === 0 ? root : resolve(root, path);
      if (!Array.isArray(array)) fail();
      array.splice(op[2], op[3], ...op[4]);
      continue;
    }
    if (op[0] === "m") {
      const array = path.length === 0 ? root : resolve(root, path);
      if (!Array.isArray(array) || array.length !== op[2].length) fail();
      const previous = array.slice();
      for (let index = 0; index < op[2].length; index += 1) {
        array[index] = previous[op[2][index]];
      }
      continue;
    }
    const parent = resolve(root, path.slice(0, -1));
    const key = path[path.length - 1];
    if (Array.isArray(parent)) {
      if (typeof key !== "number") fail();
      if (key > parent.length) fail();
    }
    const write = (value) => {
      Object.defineProperty(parent, key, { value, writable: true, enumerable: true, configurable: true });
    };
    const read = () => (Object.hasOwn(parent, key) ? parent[key] : undefined);
    switch (op[0]) {
      case "s":
        write(op[2]);
        break;
      case "d":
        if (Array.isArray(parent)) {
          if (typeof key !== "number" || key >= parent.length) fail();
          parent.splice(key, 1);
        } else {
          delete parent[key];
        }
        break;
      case "a": {
        const current = read();
        if (typeof current !== "string") fail();
        write(`${current}${op[2]}`);
        break;
      }
      case "t": {
        const current = read();
        if (typeof current !== "string") fail();
        write(current.slice(op[2]));
        break;
      }
      default:
        fail();
    }
  }
  return root;
}
