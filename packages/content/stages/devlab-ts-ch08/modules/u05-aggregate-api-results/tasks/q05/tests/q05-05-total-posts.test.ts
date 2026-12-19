// このファイルは書き換えないでください
import source from "../src/q05-05-total-posts.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { totalPosts } from "../src/q05-05-total-posts";
test("問5 totalPosts", async () => {
  await expect(totalPosts([1, 2])).resolves.toBe(4);
  await expect(totalPosts([])).resolves.toBe(0);
  expectTypeOf(totalPosts).returns.toEqualTypeOf<Promise<number>>();
});

test("境界と組み合わせ", async () => {
  await expect(totalPosts([1, 1, 4])).resolves.toBe(6);
  await expect(totalPosts([2, 3])).rejects.toThrow("投稿を取得できません");
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["totalPosts"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
