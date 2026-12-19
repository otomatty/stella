// このファイルは書き換えないでください
import source from "../src/q03-15-running-total.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { runningTotal, firstOver } from "../src/q03-15-running-total";
test("問15 runningTotal", () => {
  expect(runningTotal([1, 2, 3])).toEqual([1, 3, 6]);
  expect(runningTotal([])).toEqual([]);
  expectTypeOf(runningTotal).parameters.toEqualTypeOf<[readonly number[]]>();
  expectTypeOf(runningTotal).returns.toEqualTypeOf<number[]>();
});

test("firstOver の確認", () => {
  expect(firstOver([1, 2, 3], 3)).toBe(2);
  expect(firstOver([5, -3], 4)).toBe(0);
  expect(firstOver([], 0)).toBe(null);
  expect(firstOver([1, 3], 4)).toBe(null);
  expectTypeOf(firstOver).toEqualTypeOf<
    (costs: readonly number[], limit: number) => number | null
  >();
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["runningTotal"]) {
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
