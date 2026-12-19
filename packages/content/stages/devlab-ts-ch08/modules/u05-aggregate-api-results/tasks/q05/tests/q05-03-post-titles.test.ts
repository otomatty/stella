// このファイルは書き換えないでください
import source from "../src/q05-03-post-titles.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { postTitles } from "../src/q05-03-post-titles";
test("問3 postTitles", async () => {
  await expect(postTitles(2)).resolves.toEqual(["非同期処理のまとめ"]);
  expectTypeOf(postTitles).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(postTitles).returns.toEqualTypeOf<Promise<string[]>>();
});

test("境界と組み合わせ", async () => {
  await expect(postTitles(4)).resolves.toStrictEqual([]);
  await expect(postTitles(2)).resolves.toStrictEqual(["非同期処理のまとめ"]);
  await expect(postTitles(3)).rejects.toThrow("投稿を取得できません");
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["postTitles"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
