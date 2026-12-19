// このファイルは書き換えないでください
import source from "../src/q05-modules.ts?raw";
import { bindings } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import * as shop from "../src/q05-modules";
import * as cart from "../src/q05-modules-cart";
import * as price from "../src/q05-modules-price";
import * as format from "../src/q05-modules-format";
test("3つのファイルの公開項目を同じ参照のまままとめる", () => {
  expect(shop.priceWithTax).toBe(price.priceWithTax);
  expect(shop.TAX_RATE).toBe(price.TAX_RATE);
  expect(shop.formatYen).toBe(format.default);
  expect(shop.ValidationError).toBe(cart.ValidationError);
  expect(shop.addItem).toBe(cart.addItem);
  expect(shop.cartTotal).toBe(cart.cartTotal);
  expect(shop.cartSummary).toBe(cart.cartSummary);
  expectTypeOf<shop.CartItem>().toEqualTypeOf<cart.CartItem>();
  const { default: formatYen, ...named } = format;
  const expected = { ...cart, ...price, ...named, formatYen };
  expect(Object.keys(shop).sort()).toStrictEqual(Object.keys(expected).sort());
  for (const [key, val] of Object.entries(expected)) {
    expect(Reflect.get(shop, key), key).toBe(val);
  }
});
test("公開口から商品を追加し、税込合計と数量の検査を利用する", () => {
  const item: shop.CartItem = { name: "茶", price: 5, quantity: 2 };
  const items = shop.addItem([], item);
  const updated = shop.addItem(items, { ...item, quantity: 1 });
  expect(shop.cartSummary(updated)).toBe("1種類 合計18円");
  expect(shop.cartTotal(items)).toBe(12);
  expect(shop.formatYen(shop.priceWithTax(1000))).toBe("1,100円");
  expect(() => shop.addItem(items, { ...item, quantity: 0 })).toThrow(shop.ValidationError);
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of [
    "only reexports",
    "all from ./q05-modules-cart",
    "all from ./q05-modules-format",
    "all from ./q05-modules-price",
  ]) {
    expect(actual, key).toContain(key);
  }
});
