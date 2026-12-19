// このファイルは書き換えないでください
import source from "../src/q03-13-first-negative.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { firstNegative, negativeRows } from "../src/q03-13-first-negative";
test("問13 firstNegative", () => {
  expect(firstNegative([3, -1, -5])).toBe(-1);
  expect(firstNegative([1, 2])).toBeUndefined();
  expectTypeOf(firstNegative).parameters.toEqualTypeOf<[readonly number[]]>();
  expectTypeOf(firstNegative).returns.toEqualTypeOf<number | undefined>();
});

test("negativeRows の確認", () => {
  expect(negativeRows([[2, 0], [], [5, -1, -4], [-3]])).toStrictEqual([
    { row: 3, value: -1 },
    { row: 4, value: -3 },
  ]);
  expect(negativeRows([])).toStrictEqual([]);
  expect(negativeRows(Object.freeze([Object.freeze([0, 3])]))).toStrictEqual([]);
  expectTypeOf(negativeRows).toEqualTypeOf<
    (rows: readonly (readonly number[])[]) => { row: number; value: number }[]
  >();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["firstNegative"]) {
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
