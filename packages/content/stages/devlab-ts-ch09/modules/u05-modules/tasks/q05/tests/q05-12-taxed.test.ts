// このファイルは書き換えないでください
import source from "../src/q05-12-taxed.ts?raw";
import { bindings } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { taxed, uniquePrices } from "../src/q05-12-taxed";
test("問12 taxed", async () => {
  const lib = await import("../src/shared/q05-modules.lib");
  expect(taxed).toBe(lib.priceWithTax);
  expect(taxed(200)).toBe(220);
});

test("uniquePrices の確認", () => {
  expect(uniquePrices([100, 0, 100, 5])).toStrictEqual(["110円", "0円", "6円"]);
  expect(uniquePrices([])).toStrictEqual([]);
  expectTypeOf(uniquePrices).toEqualTypeOf<(prices: readonly number[]) => string[]>();
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["reexport priceWithTax taxed", "import priceWithTax", "import formatYen"]) {
    expect(actual, key).toContain(key);
  }
});
