// このファイルは書き換えないでください
import source from "../src/q03-16-zip-sum.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { zipSum, dailyBalance } from "../src/q03-16-zip-sum";
test("問16 zipSum", () => {
  expect(zipSum([1, 2, 3], [10, 20])).toEqual([11, 22]);
  expect(zipSum([], [1])).toEqual([]);
  expectTypeOf(zipSum).parameters.toEqualTypeOf<[readonly number[], readonly number[]]>();
  expectTypeOf(zipSum).returns.toEqualTypeOf<number[]>();
});

test("dailyBalance の確認", () => {
  expect(dailyBalance([8, 2, 9], [1, 5])).toStrictEqual([7, 4]);
  expect(dailyBalance([2], [3, 8])).toStrictEqual([-1]);
  expect(dailyBalance([], [3])).toStrictEqual([]);
  expectTypeOf(dailyBalance).toEqualTypeOf<
    (sales: readonly number[], fees: readonly number[]) => number[]
  >();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["zipSum"]) {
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
