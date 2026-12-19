// このファイルは書き換えないでください
import source from "../src/q05-11-latest-post-title.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { latestPostTitle, latestFor } from "../src/q05-11-latest-post-title";
test("問11 latestPostTitle", async () => {
  await expect(latestPostTitle(1)).resolves.toBe("ジェネリクスに挑戦");
  await expect(latestPostTitle(4)).resolves.toBeUndefined();
  expectTypeOf(latestPostTitle).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(latestPostTitle).returns.toEqualTypeOf<Promise<string | undefined>>();
});

test("latestFor の確認", async () => {
  expectTypeOf(latestFor).toEqualTypeOf<
    (ids: readonly number[]) => Promise<(string | null | undefined)[]>
  >();
  await expect(latestFor([3, 4, 2, 1])).resolves.toStrictEqual([
    null,
    undefined,
    "非同期処理のまとめ",
    "ジェネリクスに挑戦",
  ]);
  await expect(latestFor([])).resolves.toStrictEqual([]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["latestPostTitle"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
