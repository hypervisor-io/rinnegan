// Per-language global/builtin identifier sets. Used by the unknown-symbol check
// (verify.ts) to avoid flagging legitimate calls to language builtins as
// hallucinated symbols. Only languages listed here get error-severity
// unknown-symbol findings — see the honesty rule in verify.ts.

const JS_TS_BUILTINS = new Set([
  "console", "JSON", "Math", "Object", "Array", "Promise", "Set", "Map", "String",
  "Number", "Boolean", "Date", "RegExp", "Error", "TypeError", "RangeError",
  "SyntaxError", "ReferenceError", "URIError", "EvalError", "AggregateError",
  "DOMException", "Symbol", "BigInt", "WeakMap", "WeakSet", "Proxy", "Reflect",
  "Intl", "globalThis", "parseInt", "parseFloat", "isNaN", "isFinite", "encodeURI",
  "encodeURIComponent", "decodeURI", "decodeURIComponent", "atob", "btoa",
  "fetch", "Request", "Response", "Headers", "FormData", "Blob", "File", "URL",
  "URLSearchParams", "AbortController", "AbortSignal", "TextEncoder", "TextDecoder",
  "ReadableStream", "WritableStream", "TransformStream", "Event", "EventTarget",
  "CustomEvent", "ArrayBuffer", "SharedArrayBuffer", "DataView", "Int8Array",
  "Uint8Array", "Uint8ClampedArray", "Int16Array", "Uint16Array", "Int32Array",
  "Uint32Array", "Float32Array", "Float64Array", "BigInt64Array", "BigUint64Array",
  "Buffer", "process", "crypto", "performance", "queueMicrotask", "setTimeout",
  "setInterval", "clearTimeout", "clearInterval", "setImmediate", "clearImmediate",
  "structuredClone", "require",
  "describe", "it", "test", "expect", "beforeAll", "afterAll", "beforeEach",
  "afterEach", "vi", "jest",
]);

const JS_TS_RECEIVER_METHODS = new Set([
  "trim", "trimStart", "trimEnd", "replace", "replaceAll", "charCodeAt", "codePointAt",
  "charAt", "slice", "split", "join", "match", "matchAll", "test", "exec", "startsWith",
  "endsWith", "includes", "indexOf", "lastIndexOf", "toLowerCase", "toUpperCase",
  "padStart", "padEnd", "repeat", "substring", "localeCompare", "normalize", "search",
  "map", "filter", "reduce", "reduceRight", "forEach", "find", "findIndex", "findLast",
  "findLastIndex", "some", "every", "flat", "flatMap", "push", "pop", "shift", "unshift",
  "splice", "concat", "sort", "toSorted", "reverse", "toReversed", "at", "fill",
  "copyWithin", "has", "get", "set", "add", "delete", "clear", "keys", "values",
  "entries", "toString", "valueOf", "toJSON", "toFixed", "toPrecision", "toExponential",
  "then", "catch", "finally",
  "toEqual", "toStrictEqual", "toBe", "toContain", "toContainEqual", "toThrow",
  "toMatch", "toMatchObject", "toHaveLength", "toHaveProperty", "toHaveBeenCalled",
  "toHaveBeenCalledWith", "toHaveBeenCalledTimes", "toBeTruthy", "toBeFalsy",
  "toBeNull", "toBeUndefined", "toBeDefined", "toBeInstanceOf", "toBeGreaterThan",
  "toBeGreaterThanOrEqual", "toBeLessThan", "toBeLessThanOrEqual", "toBeCloseTo",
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

export const RECEIVER_BUILTINS: Record<string, Set<string>> = {
  typescript: JS_TS_RECEIVER_METHODS,
  javascript: JS_TS_RECEIVER_METHODS,
};
