// このファイルは書き換えないでください
import source from "../src/q03-12-discount-item.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { discountItem, type Item } from "../src/q03-12-discount-item";
test("問12 discountItem", () => {
  const item: Item = { id: 1, name: "りんご", price: 150, stock: 12 };
  expect(discountItem(item, 10).price).toBe(135);
  expect(discountItem(item, 15).price).toBe(127);
  expect(item.price).toBe(150);
  expectTypeOf(discountItem).parameters.toEqualTypeOf<[Item, number]>();
  expectTypeOf(discountItem).returns.toEqualTypeOf<Item>();
});

test("境界と組み合わせ", () => {
  const original = Object.freeze({ id: 1, name: "茶", price: 159, stock: 8 });
  expect(discountItem(original, 10)).toStrictEqual({ ...original, price: 143 });
  expect(discountItem(original, 100)).toStrictEqual({ ...original, price: 0 });
  expect(discountItem(original, 0)).not.toBe(original);
});

test("スプレッド構文で新しいオブジェクトを作る", () => {
  const fn = declaration(source, "discountItem");
  expect(nodes(fn.body, "SpreadElement").length).toBeGreaterThan(0);
});
