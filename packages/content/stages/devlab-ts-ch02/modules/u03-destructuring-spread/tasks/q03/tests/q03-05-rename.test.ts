// このファイルは書き換えないでください
import source from "../src/q03-05-rename.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { rename, type Item } from "../src/q03-05-rename";
test("問5 rename", () => {
  const item: Item = { id: 1, name: "りんご", price: 150, stock: 12 };
  expect(rename(item, "青りんご")).toEqual({ id: 1, name: "青りんご", price: 150, stock: 12 });
  expect(item.name).toBe("りんご");
  expectTypeOf(rename).parameters.toEqualTypeOf<[Item, string]>();
  expectTypeOf(rename).returns.toEqualTypeOf<Item>();
});

test("元の情報を保ったまま指定の項目だけを更新する", () => {
  const original = Object.freeze({ id: 5, name: "茶", price: 120, stock: 8 });
  const changed = rename(original, "なし");
  expect(changed).not.toBe(original);
  expect(changed).toStrictEqual({ ...original, name: "なし" });
});

test("スプレッド構文で新しいオブジェクトを作る", () => {
  const fn = declaration(source, "rename");
  expect(nodes(fn.body, "SpreadElement").length).toBeGreaterThan(0);
});
