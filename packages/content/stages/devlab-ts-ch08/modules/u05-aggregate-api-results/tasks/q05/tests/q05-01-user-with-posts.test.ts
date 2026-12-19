// このファイルは書き換えないでください
import source from "../src/q05-01-user-with-posts.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { userWithPosts, type User, type Post } from "../src/q05-01-user-with-posts";
test("問1 userWithPosts", async () => {
  const result = await userWithPosts(2);
  expect(result.user).toEqual({ id: 2, name: "佐藤" });
  expect(result.posts.map((p) => p.id)).toEqual([12]);
  await expect(userWithPosts(9)).rejects.toThrow("ユーザー 9 はいません");
  await expect(userWithPosts(3)).rejects.toThrow("投稿を取得できません");
  expectTypeOf(userWithPosts).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(userWithPosts).returns.toEqualTypeOf<Promise<{ user: User; posts: Post[] }>>();
});

test("境界と組み合わせ", async () => {
  await expect(userWithPosts(4)).resolves.toStrictEqual({
    user: { id: 4, name: "田中" },
    posts: [],
  });
  await expect(userWithPosts(3)).rejects.toThrow("投稿を取得できません");
  await expect(userWithPosts(9)).rejects.toThrow("ユーザー 9 はいません");
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["userWithPosts"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
