// このファイルは書き換えないでください
import source from "../src/q05-02-post-count.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { postCount } from "../src/q05-02-post-count";
test("問2 postCount", async () => {
  await expect(postCount(1)).resolves.toBe(3);
  await expect(postCount(4)).resolves.toBe(0);
  expectTypeOf(postCount).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(postCount).returns.toEqualTypeOf<Promise<number>>();
});

test("境界と組み合わせ", async () => {
  await expect(postCount(4)).resolves.toBe(0);
  await expect(postCount(3)).rejects.toThrow("投稿を取得できません");
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["postCount"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
