// このファイルは書き換えないでください
import source from "../src/q03-14-all-even.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { allEven, evenRows } from "../src/q03-14-all-even";
test("問14 allEven", () => {
  expect(allEven([2, 4, 6])).toBe(true);
  expect(allEven([2, 4, 5])).toBe(false);
  expect(allEven([])).toBe(true);
  expectTypeOf(allEven).parameters.toEqualTypeOf<[readonly number[]]>();
  expectTypeOf(allEven).returns.toEqualTypeOf<boolean>();
});

test("evenRows の確認", () => {
  expect(evenRows([[], [0, -2], [2, 3], [6]])).toStrictEqual([1, 3]);
  expect(evenRows([])).toStrictEqual([]);
  expect(evenRows([[1], [3]])).toStrictEqual([]);
  expectTypeOf(evenRows).toEqualTypeOf<(rows: readonly (readonly number[])[]) => number[]>();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["allEven"]) {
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
