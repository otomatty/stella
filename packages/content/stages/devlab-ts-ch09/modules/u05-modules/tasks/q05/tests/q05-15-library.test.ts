// このファイルは書き換えないでください
import source from "../src/q05-15-library.ts?raw";
import { bindings } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { library, offers } from "../src/q05-15-library";
test("問15 library", async () => {
  const lib = await import("../src/shared/q05-modules.lib");
  expect(library.SITE_NAME).toBe("サンプル商店");
  expect(library.priceWithTax).toBe(lib.priceWithTax);
});

test("offers の確認", () => {
  expect(offers(["ぶどう", "なし", "りんご", "ぶどう"])).toStrictEqual([
    "ぶどう: 495円",
    "りんご: 132円",
  ]);
  expect(offers([])).toStrictEqual([]);
  expectTypeOf(offers).toEqualTypeOf<(names: readonly string[]) => string[]>();
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["reexport * library", "import * shop"]) {
    expect(actual, key).toContain(key);
  }
});
