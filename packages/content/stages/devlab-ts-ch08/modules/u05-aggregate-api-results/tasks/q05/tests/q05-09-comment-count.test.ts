// このファイルは書き換えないでください
import source from "../src/q05-09-comment-count.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { commentCount, popularPosts } from "../src/q05-09-comment-count";
test("問9 commentCount", async () => {
  await expect(commentCount(10)).resolves.toBe(2);
  await expect(commentCount(11)).resolves.toBe(0);
  expectTypeOf(commentCount).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(commentCount).returns.toEqualTypeOf<Promise<number>>();
});

test("境界と組み合わせ", async () => {
  await expect(commentCount(12)).resolves.toBe(1);
  await expect(commentCount(13)).resolves.toBe(1);
  await expect(commentCount(99)).resolves.toBe(0);
});

test("popularPosts の確認", async () => {
  expectTypeOf(popularPosts).toEqualTypeOf<
    (ids: readonly number[], minimum: number) => Promise<{ id: number; count: number }[]>
  >();
  await expect(popularPosts([12, 11, 10, 12], 1)).resolves.toStrictEqual([
    { id: 12, count: 1 },
    { id: 10, count: 2 },
    { id: 12, count: 1 },
  ]);
  await expect(popularPosts([13, 10], 2)).resolves.toStrictEqual([{ id: 10, count: 2 }]);
  await expect(popularPosts([11], 0)).resolves.toStrictEqual([{ id: 11, count: 0 }]);
  await expect(popularPosts([], 0)).resolves.toStrictEqual([]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["commentCount"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
