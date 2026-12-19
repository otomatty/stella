// このファイルは書き換えないでください
import source from "../src/q03-14-is-expensive.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isExpensive, type Item, freeShipping } from "../src/q03-14-is-expensive";
test("問14 isExpensive", () => {
  expect(isExpensive({ id: 1, name: "りんご", price: 150, stock: 12 })).toBe(false);
  expect(isExpensive({ id: 2, name: "メロン", price: 1000, stock: 1 })).toBe(true);
  expectTypeOf(isExpensive).parameters.toEqualTypeOf<[Item]>();
  expectTypeOf(isExpensive).returns.toEqualTypeOf<boolean>();
});

test("freeShipping の確認", () => {
  expect(freeShipping({ id: 2, name: "茶", price: 500, stock: 2 }, 2)).toBe(true);
  expect(freeShipping({ id: 2, name: "茶", price: 499, stock: 2 }, 2)).toBe(false);
  expect(freeShipping({ id: 2, name: "茶", price: 600, stock: 1 }, 2)).toBe(false);
  expectTypeOf(freeShipping).toEqualTypeOf<(item: Item, quantity: number) => boolean>();
});

test("分割代入で取り出す", () => {
  const fn = declaration(source, "isExpensive");
  expect(nodes(fn.params, "ObjectPattern").length).toBeGreaterThan(0);
});
