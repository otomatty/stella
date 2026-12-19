// このファイルは書き換えないでください
import source from "../src/q03-19-dedupe.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { dedupe, uniqueTags } from "../src/q03-19-dedupe";
test("問19 dedupe", () => {
  expect(dedupe(["a", "b", "a", "c", "b"])).toEqual(["a", "b", "c"]);
  expect(dedupe([])).toEqual([]);
  expectTypeOf(dedupe).parameters.toEqualTypeOf<[readonly string[]]>();
  expectTypeOf(dedupe).returns.toEqualTypeOf<string[]>();
});

test("uniqueTags の確認", () => {
  expect(uniqueTags([[" B ", "a"], [], ["A", "b", " C "]])).toStrictEqual(["b", "a", "c"]);
  expect(uniqueTags([[" ", ""]])).toStrictEqual([]);
  expect(uniqueTags([])).toStrictEqual([]);
  expectTypeOf(uniqueTags).toEqualTypeOf<(rows: readonly (readonly string[])[]) => string[]>();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["dedupe"]) {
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
