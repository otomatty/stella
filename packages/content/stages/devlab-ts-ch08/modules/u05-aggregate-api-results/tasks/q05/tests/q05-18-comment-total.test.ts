// このファイルは書き換えないでください
import source from "../src/q05-18-comment-total.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { commentTotal, commentReport } from "../src/q05-18-comment-total";
test("問18 commentTotal", async () => {
  await expect(commentTotal(1)).resolves.toBe(3);
  await expect(commentTotal(2)).resolves.toBe(1);
  expectTypeOf(commentTotal).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(commentTotal).returns.toEqualTypeOf<Promise<number>>();
});

test("commentReport の確認", async () => {
  expectTypeOf(commentReport).toEqualTypeOf<
    (
      ids: readonly number[],
    ) => Promise<{ total: number; top: number | undefined; failed: number[] }>
  >();
  await expect(commentReport([2, 3, 1, 4])).resolves.toStrictEqual({
    total: 4,
    top: 1,
    failed: [3],
  });
  await expect(commentReport([4, 0])).resolves.toStrictEqual({ total: 0, top: 4, failed: [] });
  await expect(commentReport([3])).resolves.toStrictEqual({
    total: 0,
    top: undefined,
    failed: [3],
  });
  await expect(commentReport([])).resolves.toStrictEqual({ total: 0, top: undefined, failed: [] });
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["commentTotal"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
