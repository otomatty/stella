// このファイルは書き換えないでください
import source from "../src/q03-04-add-stock.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { addStock, type Item } from "../src/q03-04-add-stock";
test("問4 addStock", () => {
  const item: Item = { id: 1, name: "りんご", price: 150, stock: 12 };
  expect(addStock(item, 8).stock).toBe(20);
  expect(item.stock).toBe(12);
  expectTypeOf(addStock).parameters.toEqualTypeOf<[Item, number]>();
  expectTypeOf(addStock).returns.toEqualTypeOf<Item>();
});

test("境界と組み合わせ", () => {
  const old = Object.freeze({ id: 2, name: "茶", price: 250, stock: 4 });
  const added = addStock(old, 0);
  expect(added).toStrictEqual(old);
  expect(added).not.toBe(old);
});

test("スプレッド構文で新しいオブジェクトを作る", () => {
  const fn = declaration(source, "addStock");
  expect(nodes(fn.body, "SpreadElement").length).toBeGreaterThan(0);
});
