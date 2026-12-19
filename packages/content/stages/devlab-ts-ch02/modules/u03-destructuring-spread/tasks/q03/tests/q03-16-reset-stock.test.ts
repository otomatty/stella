// このファイルは書き換えないでください
import source from "../src/q03-16-reset-stock.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { resetStock, type Item, clearance } from "../src/q03-16-reset-stock";
test("問16 resetStock", () => {
  const item: Item = { id: 1, name: "りんご", price: 150, stock: 12 };
  expect(resetStock(item).stock).toBe(0);
  expect(item.stock).toBe(12);
  expectTypeOf(resetStock).parameters.toEqualTypeOf<[Item]>();
  expectTypeOf(resetStock).returns.toEqualTypeOf<Item>();
});

test("clearance の確認", () => {
  expect(clearance(Object.freeze({ id: 1, name: "紙", price: 35, stock: 4 }))).toStrictEqual({
    item: { id: 1, name: "紙", price: 35, stock: 0 },
    removedValue: 140,
  });
  expect(clearance({ id: 0, name: "筆", price: 20, stock: 0 })).toStrictEqual({
    item: { id: 0, name: "筆", price: 20, stock: 0 },
    removedValue: 0,
  });
  expectTypeOf(clearance).toEqualTypeOf<(item: Item) => { item: Item; removedValue: number }>();
  const a = { id: 1, name: "茶", price: 0, stock: 1 };
  expect(clearance(a).item).not.toBe(a);
  expect(a.stock).toBe(1);
});

test("スプレッド構文で新しいオブジェクトを作る", () => {
  const fn = declaration(source, "resetStock");
  expect(nodes(fn.body, "SpreadElement").length).toBeGreaterThan(0);
});
