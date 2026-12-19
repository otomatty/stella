// このファイルは書き換えないでください
import source from "../src/q05-05-shopping-cart.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { ShoppingCart } from "../src/q05-05-shopping-cart";

test("問5 ShoppingCart", () => {
  const cart = new ShoppingCart();
  cart.add("りんご", 150, 2);
  cart.add("みかん", 80);
  expect(cart.total()).toBe(380);
  cart.add("りんご", 150);
  expect(cart.total()).toBe(530);
  cart.remove("りんご");
  expect(cart.total()).toBe(80);
});

test("境界と組み合わせ", () => {
  const c = new ShoppingCart();
  c.add("水", 12);
  c.add("水", 15, 3);
  expect(c.total()).toBe(48);
  c.remove("水");
  expect(c.total()).toBe(0);
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "ShoppingCart").privateFields).toBeGreaterThan(0);
});
