// このファイルは書き換えないでください
import source from "../src/q05-17-search-posts.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { searchPosts, matchingTitles } from "../src/q05-17-search-posts";
test("問17 searchPosts", async () => {
  await expect(searchPosts([1, 2, 3], "型")).resolves.toEqual(["型注釈のこつ"]);
  await expect(searchPosts([2, 1], "の")).resolves.toEqual(["非同期処理のまとめ", "型注釈のこつ"]);
  expectTypeOf(searchPosts).returns.toEqualTypeOf<Promise<string[]>>();
});

test("matchingTitles の確認", async () => {
  expectTypeOf(matchingTitles).toEqualTypeOf<
    (ids: readonly number[], words: readonly string[]) => Promise<string[]>
  >();
  await expect(matchingTitles([2, 1, 3], [" 型 ", "", "の", "型"])).resolves.toStrictEqual([
    "型注釈のこつ",
    "非同期処理のまとめ",
  ]);
  await expect(matchingTitles([1, 1], ["Type", "始め"])).resolves.toStrictEqual([
    "TypeScript を始めました",
  ]);
  await expect(matchingTitles([3], ["型"])).resolves.toStrictEqual([]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["searchPosts"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
