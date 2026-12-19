// このファイルは書き換えないでください
import source from "../src/q03-06-reverse-array.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { reverseArray } from "../src/q03-06-reverse-array";
test("問6 reverseArray", () => {
  expect(reverseArray(["a", "b", "c"])).toEqual(["c", "b", "a"]);
  expect(reverseArray([])).toEqual([]);
  expectTypeOf(reverseArray).parameters.toEqualTypeOf<[readonly string[]]>();
  expectTypeOf(reverseArray).returns.toEqualTypeOf<string[]>();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["reverseArray"]) {
    const body = declaration(source, name).body;
    expect(
      ["ForStatement"].some((kind) => nodes(body, kind).length > 0),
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
