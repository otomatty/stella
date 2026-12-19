// このファイルは書き換えないでください
import source from "../src/q03-01-sum-array.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { sumArray } from "../src/q03-01-sum-array";
test("問1 sumArray", () => {
  expect(sumArray([1, 2, 3])).toBe(6);
  expect(sumArray([])).toBe(0);
  expectTypeOf(sumArray).parameters.toEqualTypeOf<[readonly number[]]>();
  expectTypeOf(sumArray).returns.toEqualTypeOf<number>();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["sumArray"]) {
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
