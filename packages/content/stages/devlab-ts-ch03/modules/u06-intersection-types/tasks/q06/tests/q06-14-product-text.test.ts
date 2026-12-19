// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import {
  productText,
  type Product,
  type Named,
  type Priced,
  type Identified,
  saleLabel,
} from "../src/q06-14-product-text";
test("問14 productText", () => {
  expectTypeOf<Product>().toEqualTypeOf<Named & Priced & Identified>();
  expect(productText({ id: 1, name: "りんご", price: 150 })).toBe("#1 りんご 150円");
  expectTypeOf(productText).parameters.toEqualTypeOf<[Product]>();
  expectTypeOf(productText).returns.toEqualTypeOf<string>();
});

test("saleLabel の確認", () => {
  expect(saleLabel(Object.freeze({ id: 1, name: "本", price: 100 }), { coupon: 150 })).toBe(
    "#1 本 0円",
  );
  expect(saleLabel({ id: 2, name: "茶", price: 50 }, {})).toBe("#2 茶 50円");
  expectTypeOf(saleLabel).toEqualTypeOf<
    (product: Product, option: { coupon?: number }) => string
  >();
});
