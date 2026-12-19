// このファイルは書き換えないでください
import source from "../src/q03-20-with-tax.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { withTax, type Item, prepareOrder } from "../src/q03-20-with-tax";
test("問20 withTax", () => {
  const item: Item = { id: 1, name: "りんご", price: 150, stock: 12 };
  expect(withTax(item).price).toBe(165);
  expect(item.price).toBe(150);
  expectTypeOf(withTax).parameters.toEqualTypeOf<[Item]>();
  expectTypeOf(withTax).returns.toEqualTypeOf<Item>();
});

test("prepareOrder の確認", () => {
  expect(prepareOrder({ id: 1, name: "紙", price: 19, stock: 2 }, { quantity: 2 })).toStrictEqual({
    remaining: { id: 1, name: "紙", price: 19, stock: 0 },
    total: 40,
  });
  expect(
    prepareOrder(Object.freeze({ id: 2, name: "豆", price: 100, stock: 3 }), {
      quantity: 1,
      price: 0,
    }),
  ).toStrictEqual({ remaining: { id: 2, name: "豆", price: 100, stock: 2 }, total: 0 });
  expect(() => prepareOrder({ id: 1, name: "紙", price: 19, stock: 2 }, { quantity: 0 })).toThrow(
    Error,
  );
  expect(() => prepareOrder({ id: 1, name: "紙", price: 19, stock: 2 }, { quantity: 3 })).toThrow(
    Error,
  );
  expect(() => prepareOrder({ id: 1, name: "紙", price: 19, stock: 2 }, { quantity: 1.5 })).toThrow(
    Error,
  );
  expectTypeOf(prepareOrder).toEqualTypeOf<
    (item: Item, order: { quantity: number; price?: number }) => { remaining: Item; total: number }
  >();
  const a = Object.freeze({ id: 1, name: "茶", price: 900, stock: 3 });
  expect(prepareOrder(a, { quantity: 2, price: 150 })).toStrictEqual({
    remaining: { ...a, stock: 1 },
    total: 330,
  });
});

test("スプレッド構文で新しいオブジェクトを作る", () => {
  const fn = declaration(source, "withTax");
  expect(nodes(fn.body, "SpreadElement").length).toBeGreaterThan(0);
});
