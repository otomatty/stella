// このファイルは書き換えないでください
import source from "../src/q03-10-count-upper.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { countUpper, loudWords } from "../src/q03-10-count-upper";
test("問10 countUpper", () => {
  expect(countUpper("TypeScript")).toBe(2);
  expect(countUpper("abc")).toBe(0);
  expectTypeOf(countUpper).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(countUpper).returns.toEqualTypeOf<number>();
});

test("loudWords の確認", () => {
  expect(loudWords([" Hi ", " STELLA ", "A1B", "あ"])).toStrictEqual(["STELLA", "A1B"]);
  expect(loudWords([])).toStrictEqual([]);
  expectTypeOf(loudWords).toEqualTypeOf<(words: readonly string[]) => string[]>();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["countUpper"]) {
    const body = declaration(source, name).body;
    expect(
      ["ForStatement", "ForOfStatement"].some((kind) => nodes(body, kind).length > 0),
      name,
    ).toBe(true);
    const shortcuts = nodes(body, "MemberExpression").some((x) =>
      nodes(x.property, "Identifier").some((p) =>
        ["map", "filter", "reduce", "forEach"].includes(String(p.name)),
      ),
    );
    expect(shortcuts, name).toBe(false);
  }
});
