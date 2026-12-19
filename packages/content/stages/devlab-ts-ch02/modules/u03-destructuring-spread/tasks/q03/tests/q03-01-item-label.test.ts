// このファイルは書き換えないでください
import source from "../src/q03-01-item-label.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { itemLabel, type Item } from "../src/q03-01-item-label";
test("問1 itemLabel", () => {
  expect(itemLabel({ id: 1, name: "りんご", price: 150, stock: 12 })).toBe("りんご 150円");
  expectTypeOf(itemLabel).parameters.toEqualTypeOf<[Item]>();
  expectTypeOf(itemLabel).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(itemLabel(Object.freeze({ id: 5, name: "水", price: 0, stock: 1 }))).toBe("水 0円");
  expect(itemLabel({ id: 8, name: "茶", price: 2300, stock: 0 })).toBe("茶 2300円");
});

test("分割代入で取り出す", () => {
  const fn = declaration(source, "itemLabel");
  expect(nodes([fn.params, fn.body], "ObjectPattern").length).toBeGreaterThan(0);
});
