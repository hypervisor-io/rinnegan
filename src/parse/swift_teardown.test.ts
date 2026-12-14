import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");

describe("tree-sitter runtime teardown", () => {
  it("exits cleanly after parsing Swift", () => {
    const script = `
      import Parser from "web-tree-sitter";
      import { createRequire } from "node:module";
      const require = createRequire(import.meta.url);
      await Parser.init();
      const Lang = await Parser.Language.load(
        require.resolve("tree-sitter-wasms/out/tree-sitter-swift.wasm"),
      );
      const parser = new Parser();
      parser.setLanguage(Lang);
      const tree = parser.parse("func f() -> Int { return 1 }");
      tree.delete();
      parser.delete();
    `;
    const result = spawnSync(
      process.execPath,
      ["--input-type=module", "-e", script],
      { cwd: root, encoding: "utf8", timeout: 20_000 },
    );
    expect(result.status).toBe(0);
    expect(result.stderr).toBe("");
  });
});
