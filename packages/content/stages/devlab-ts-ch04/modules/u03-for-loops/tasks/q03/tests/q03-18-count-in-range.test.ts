// このファイルは書き換えないでください
import source from "../src/q03-18-count-in-range.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { countInRange, histogram } from "../src/q03-18-count-in-range";
test("問18 countInRange", () => {
  expect(countInRange([1, 5, 10, 15], 5, 10)).toBe(2);
  expect(countInRange([], 0, 1)).toBe(0);
  expectTypeOf(countInRange).parameters.toEqualTypeOf<[readonly number[], number, number]>();
  expectTypeOf(countInRange).returns.toEqualTypeOf<number>();
});

test("histogram の確認", () => {
  expect(
    histogram(
      [0, 1, 2, 2, 3],
      [
        [0, 2],
        [3, 2],
        [2, 2],
      ],
    ),
  ).toStrictEqual([4, 3, 2]);
  expect(histogram([], [[2, 1]])).toStrictEqual([0]);
  expect(histogram([1], [])).toStrictEqual([]);
  expectTypeOf(histogram).toEqualTypeOf<
    (values: readonly number[], ranges: readonly [number, number][]) => number[]
  >();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["countInRange"]) {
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
