// このファイルは書き換えないでください
import source from "../src/q03-11-copy-item.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { copyItem, type Item, duplicateItem } from "../src/q03-11-copy-item";
test("問11 copyItem", () => {
  const item: Item = { id: 1, name: "りんご", price: 150, stock: 12 };
  const copied = copyItem(item);
  expect(copied).toEqual(item);
  expect(copied).not.toBe(item);
  expectTypeOf(copyItem).parameters.toEqualTypeOf<[Item]>();
  expectTypeOf(copyItem).returns.toEqualTypeOf<Item>();
});

test("duplicateItem の確認", () => {
  expect(duplicateItem({ id: 1, name: "米", price: 200, stock: 4 }, 5)).toStrictEqual({
    id: 5,
    name: "米（複製）",
    price: 200,
    stock: 0,
  });
  expect(duplicateItem(Object.freeze({ id: 3, name: "布", price: 0, stock: 2 }), 0)).toStrictEqual({
    id: 0,
    name: "布（複製）",
    price: 0,
    stock: 0,
  });
  expectTypeOf(duplicateItem).toEqualTypeOf<(item: Item, id: number) => Item>();
});

test("スプレッド構文で新しいオブジェクトを作る", () => {
  const fn = declaration(source, "copyItem");
  expect(nodes(fn.body, "SpreadElement").length).toBeGreaterThan(0);
});
