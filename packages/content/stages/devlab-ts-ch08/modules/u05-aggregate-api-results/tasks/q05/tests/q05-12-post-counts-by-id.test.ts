// このファイルは書き換えないでください
import source from "../src/q05-12-post-counts-by-id.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { postCountsById, postTotals } from "../src/q05-12-post-counts-by-id";
test("問12 postCountsById", async () => {
  await expect(postCountsById([1, 2, 3])).resolves.toEqual({ 1: 3, 2: 1 });
  expectTypeOf(postCountsById).returns.toEqualTypeOf<Promise<Record<number, number>>>();
});

test("postTotals の確認", async () => {
  expectTypeOf(postTotals).toEqualTypeOf<
    (ids: readonly number[]) => Promise<{ total: number; failed: number[] }>
  >();
  await expect(postTotals([4, 3, 2, 1, 3, 1])).resolves.toStrictEqual({ total: 4, failed: [3] });
  await expect(postTotals([4, 9])).resolves.toStrictEqual({ total: 0, failed: [] });
  await expect(postTotals([])).resolves.toStrictEqual({ total: 0, failed: [] });
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["postCountsById"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
