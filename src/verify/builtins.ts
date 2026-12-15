// Per-language global/builtin identifier sets. Used by the unknown-symbol check
// (verify.ts) to avoid flagging legitimate calls to language builtins as
// hallucinated symbols. Only languages listed here get error-severity
// unknown-symbol findings — see the honesty rule in verify.ts.

const JS_TS_BUILTINS = new Set([
  "console", "JSON", "Math", "Object", "Array", "Promise", "Set", "Map", "String",
  "Number", "Boolean", "Date", "RegExp", "Error", "Symbol", "parseInt", "parseFloat",
  "isNaN", "fetch", "setTimeout", "setInterval", "clearTimeout", "clearInterval",
  "structuredClone", "require",
]);

const PYTHON_BUILTINS = new Set([
  "print", "len", "range", "str", "int", "float", "dict", "list", "set", "tuple",
  "open", "isinstance", "super", "enumerate", "zip", "map", "filter", "sorted",
  "getattr", "setattr", "hasattr", "type", "Exception", "ValueError", "TypeError",
  "all", "any", "next", "iter", "reversed", "sum", "min", "max", "abs", "round",
  "bytes", "bytearray", "memoryview", "frozenset", "callable", "aiter", "anext",
  "repr", "hash", "id", "dir", "vars", "globals", "locals", "eval", "exec",
  "compile", "input", "property", "staticmethod", "classmethod", "object",
  "issubclass", "exit", "quit", "help", "AssertionError", "KeyError",
  "IndexError", "AttributeError", "RuntimeError", "OSError", "FileNotFoundError",
  "StopIteration", "NotImplementedError", "ImportError", "ModuleNotFoundError",
  "PermissionError", "TimeoutError", "ConnectionError",
]);

const GO_BUILTINS = new Set([
  "make", "len", "cap", "new", "append", "copy", "delete", "panic", "recover",
  "print", "println", "close", "min", "max", "clear",
]);

export const BUILTINS: Record<string, Set<string>> = {
  typescript: JS_TS_BUILTINS,
  javascript: JS_TS_BUILTINS,
  python: PYTHON_BUILTINS,
  go: GO_BUILTINS,
};
