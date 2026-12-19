// このファイルは書き換えないでください
import source from "../src/q05-09-site-title.ts?raw";
import { bindings } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { siteTitle, storeHeading } from "../src/q05-09-site-title";
test("問9 siteTitle", () => {
  expect(siteTitle("商品一覧")).toBe("商品一覧 | サンプル商店");
  expectTypeOf(siteTitle).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(siteTitle).returns.toEqualTypeOf<string>();
});

test("storeHeading の確認", () => {
  expect(storeHeading("新着", 100)).toBe("新着 | サンプル商店（110円）");
  expect(storeHeading("特集", 0)).toBe("特集 | サンプル商店（0円）");
  expectTypeOf(storeHeading).toEqualTypeOf<(page: string, price: number) => string>();
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["import * shop"]) {
    expect(actual, key).toContain(key);
  }
});
