// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { Cart } from "../src/q01-14-cart";

test("問14 Cart", () => {
  const cart = new Cart();
  cart.add("りんご", 150);
  cart.add("みかん", 80);
  expect(cart.total()).toBe(230);
  expect(cart.items).toEqual([
    { name: "りんご", price: 150 },
    { name: "みかん", price: 80 },
  ]);
  expectTypeOf<Cart["add"]>().toEqualTypeOf<(name: string, price: number) => void>();
  expectTypeOf<Cart["total"]>().toEqualTypeOf<() => number>();
});

test("状態の変化と境界", () => {
  const a = new Cart();
  a.add("桃", 200);
  a.add("水", 70);
  a.add("桃", 160);
  expect(a.remove("桃")).toBe(2);
  expect(a.total()).toBe(70);
  expect(a.remove("桃")).toBe(0);
  expect(new Cart().total()).toBe(0);
});
