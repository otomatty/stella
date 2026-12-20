import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { checkStarterWhitespace } from "./starter-whitespace-check.js";

const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

const task = "sample/modules/u01/tasks/q01";

function stages(files: Record<string, string>): string {
  const root = mkdtempSync(join(tmpdir(), "stella-starter-whitespace-"));
  roots.push(root);
  for (const [rel, body] of Object.entries(files)) {
    const file = join(root, task, rel);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, body);
  }
  return root;
}

describe("雛形の特殊な空白の検査", () => {
  it("コメントと文字列の特殊な空白を行・列つきで検出する", () => {
    const file = "starter/src/a.ts";
    const root = stages({
      [file]: '// 復習\u3000問4、問8\r\nconst text = "a\u00A0b";\n',
    });
    expect(checkStarterWhitespace(root)).toEqual([
      {
        file: `${task}/${file}`,
        line: 1,
        column: 6,
        message:
          "全角スペース (U+3000) があります。雛形は受講者がそのまま lint にかけるので、半角スペースにしてください。",
      },
      {
        file: `${task}/${file}`,
        line: 2,
        column: 16,
        message:
          "特殊な空白 (U+00A0) があります。雛形は受講者がそのまま lint にかけるので、半角スペースにしてください。",
      },
    ]);
  });

  it("半角スペースとタブを使った雛形は通す", () => {
    const root = stages({ "starter/src/a.ts": "// 復習 問4、問8\n\tconst answer = 1;\n" });
    expect(checkStarterWhitespace(root)).toEqual([]);
  });

  it("テスト・解答・依存のファイルを無視する", () => {
    const root = stages({
      "tests/a.test.ts": '"\u3000"',
      "private/a.ts": '"\u3000"',
      "solution/a.ts": '"\u3000"',
      "starter/node_modules/a/index.js": '"\u3000"',
    });
    expect(checkStarterWhitespace(root)).toEqual([]);
  });

  it("対象外の拡張子を無視する", () => {
    const root = stages({
      "starter/README.md": "タイトル\u3000説明",
      "starter/config.json": '{"name":"a\u3000b"}',
    });
    expect(checkStarterWhitespace(root)).toEqual([]);
  });
});
