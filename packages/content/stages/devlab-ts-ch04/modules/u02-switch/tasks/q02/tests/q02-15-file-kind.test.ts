// このファイルは書き換えないでください
import source from "../src/q02-15-file-kind.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { fileKind, classify } from "../src/q02-15-file-kind";
test("問15 fileKind", () => {
  expect(fileKind("jpg")).toBe("画像");
  expect(fileKind("mov")).toBe("動画");
  expect(fileKind("pdf")).toBe("文書");
  expect(fileKind("zip")).toBe("その他");
  expectTypeOf(fileKind).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(fileKind).returns.toEqualTypeOf<"画像" | "動画" | "文書" | "その他">();
});

test("classify の確認", () => {
  expect(classify(" a.v2.JpG ")).toBe("画像");
  expect(classify("x.MOV")).toBe("動画");
  expect(classify(".pdf")).toBe("その他");
  expect(classify("png")).toBe("その他");
  expect(classify("a.x.DOCX")).toBe("文書");
  expectTypeOf(classify).toEqualTypeOf<(file: string) => "画像" | "動画" | "文書" | "その他">();
});

test("引数を switch で分岐する", () => {
  for (const name of ["fileKind"]) {
    const fn = declaration(source, name);
    const params = nodes(fn.params, "Identifier").map((id) => id.name);
    const switches = nodes(fn.body, "SwitchStatement");
    expect(
      switches.some(
        (s) =>
          nodes(s.discriminant, "Identifier").some((id) => params.includes(id.name)) &&
          nodes(s.cases, "SwitchCase").filter((c) => c.test !== null).length >= 2,
      ),
      name,
    ).toBe(true);
  }
});
