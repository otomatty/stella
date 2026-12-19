// このファイルは書き換えないでください
import source from "../src/q03-03-set-stock.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { setStock, type Item } from "../src/q03-03-set-stock";
test("問3 setStock", () => {
  const item: Item = { id: 1, name: "りんご", price: 150, stock: 12 };
  expect(setStock(item, 0)).toEqual({ id: 1, name: "りんご", price: 150, stock: 0 });
  expect(item.stock).toBe(12);
  expectTypeOf(setStock).parameters.toEqualTypeOf<[Item, number]>();
  expectTypeOf(setStock).returns.toEqualTypeOf<Item>();
});

test("元の情報を保ったまま指定の項目だけを更新する", () => {
  const original = Object.freeze({ id: 5, name: "茶", price: 120, stock: 8 });
  const changed = setStock(original, 0);
  expect(changed).not.toBe(original);
  expect(changed).toStrictEqual({ ...original, stock: 0 });
});

test("スプレッド構文で新しいオブジェクトを作る", () => {
  const fn = declaration(source, "setStock");
  expect(nodes(fn.body, "SpreadElement").length).toBeGreaterThan(0);
});
