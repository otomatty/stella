// このファイルは書き換えないでください
import source from "../src/q05-16-posts-with-author.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { postsWithAuthor, byAuthor } from "../src/q05-16-posts-with-author";
test("問16 postsWithAuthor", async () => {
  const rows = await postsWithAuthor([2, 1]);
  expect(rows[0]).toEqual({ title: "非同期処理のまとめ", author: "佐藤" });
  expect(rows.map((r) => r.author)).toEqual(["佐藤", "山田", "山田", "山田"]);
  await expect(postsWithAuthor([3])).rejects.toThrow("投稿を取得できません");
  expectTypeOf(postsWithAuthor).returns.toEqualTypeOf<
    Promise<{ title: string; author: string }[]>
  >();
});

test("byAuthor の確認", async () => {
  expectTypeOf(byAuthor).toEqualTypeOf<
    (
      ids: readonly number[],
    ) => Promise<{ authors: { name: string; titles: string[] }[]; failed: number[] }>
  >();
  await expect(byAuthor([4, 9, 2, 3, 2])).resolves.toStrictEqual({
    authors: [{ name: "佐藤", titles: ["非同期処理のまとめ"] }],
    failed: [9, 3],
  });
  await expect(byAuthor([4])).resolves.toStrictEqual({ authors: [], failed: [] });
  await expect(byAuthor([])).resolves.toStrictEqual({ authors: [], failed: [] });
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["postsWithAuthor"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
