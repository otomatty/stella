// このファイルは書き換えないでください
import source from "../src/q03-17-flatten.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { flatten, rowTotals } from "../src/q03-17-flatten";
test("問17 flatten", () => {
  expect(flatten([[1, 2], [3], []])).toEqual([1, 2, 3]);
  expect(flatten([])).toEqual([]);
  expectTypeOf(flatten).parameters.toEqualTypeOf<[readonly (readonly number[])[]]>();
  expectTypeOf(flatten).returns.toEqualTypeOf<number[]>();
});

test("rowTotals の確認", () => {
  expect(rowTotals([[2, 1, 2], [], [8, -2]], 2)).toStrictEqual([4, 0, 8]);
  expect(rowTotals([[-3, -2, 1], [0]], -2)).toStrictEqual([-1, 0]);
  expect(rowTotals([], 1)).toStrictEqual([]);
  expectTypeOf(rowTotals).toEqualTypeOf<
    (rows: readonly (readonly number[])[], min: number) => number[]
  >();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["flatten"]) {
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
