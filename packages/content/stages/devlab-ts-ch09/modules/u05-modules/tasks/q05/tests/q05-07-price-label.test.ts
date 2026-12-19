// このファイルは書き換えないでください
import source from "../src/q05-07-price-label.ts?raw";
import { bindings } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { priceLabel, taxedLabel } from "../src/q05-07-price-label";
test("問7 priceLabel", () => {
  expect(priceLabel(1200)).toBe("1,200円");
  expectTypeOf(priceLabel).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(priceLabel).returns.toEqualTypeOf<string>();
});

test("taxedLabel の確認", () => {
  expect(taxedLabel(1200)).toBe("1,320円");
  expect(taxedLabel(5)).toBe("6円");
  expect(taxedLabel(0)).toBe("0円");
  expectTypeOf(taxedLabel).toEqualTypeOf<(price: number) => string>();
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["import formatYen yen", "import priceWithTax"]) {
    expect(actual, key).toContain(key);
  }
});
