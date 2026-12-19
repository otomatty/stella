// このファイルは書き換えないでください
import source from "../src/q03-02-set-price.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { setPrice, type Item } from "../src/q03-02-set-price";
test("問2 setPrice", () => {
  const item: Item = { id: 1, name: "りんご", price: 150, stock: 12 };
  expect(setPrice(item, 120)).toEqual({ id: 1, name: "りんご", price: 120, stock: 12 });
  expect(item.price).toBe(150);
  expectTypeOf(setPrice).parameters.toEqualTypeOf<[Item, number]>();
  expectTypeOf(setPrice).returns.toEqualTypeOf<Item>();
});

test("元の情報を保ったまま指定の項目だけを更新する", () => {
  const original = Object.freeze({ id: 5, name: "茶", price: 120, stock: 8 });
  const changed = setPrice(original, 0);
  expect(changed).not.toBe(original);
  expect(changed).toStrictEqual({ ...original, price: 0 });
});

test("スプレッド構文で新しいオブジェクトを作る", () => {
  const fn = declaration(source, "setPrice");
  expect(nodes(fn.body, "SpreadElement").length).toBeGreaterThan(0);
});
