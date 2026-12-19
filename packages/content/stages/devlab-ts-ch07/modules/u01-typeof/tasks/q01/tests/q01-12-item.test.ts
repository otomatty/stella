// このファイルは書き換えないでください
import source from "../src/q01-12-item.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Item, affordable, makeItem } from "../src/q01-12-item";
test("問12 Item", () => {
  expectTypeOf<Item>().toEqualTypeOf<{ name: string; price: number; createdAt: number }>();
});

test("affordable の確認", () => {
  expectTypeOf(affordable).toEqualTypeOf<(items: readonly Item[], limit: number) => Item[]>();
  const a = makeItem("靴", 5);
  const b = makeItem("本", 3);
  const row = affordable(Object.freeze([a, b, makeItem("絵", 8)]), 5);
  expect(row).toStrictEqual([b, a]);
  expect(row[0]).not.toBe(b);
  expect(affordable([b], 2)).toStrictEqual([]);
});

test("指定された型の作り方を確認する", () => {
  const tagsItem = typeOperators(source, "Item");
  expect(tagsItem, "Item").toContain("typeof makeItem");
  expect(tagsItem, "Item").toContain("ReturnType");
});
