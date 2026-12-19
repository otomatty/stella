// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { toFruit, type Fruit, fruitList } from "../src/q07-14-to-fruit";
test("問14 toFruit", () => {
  expect(toFruit("apple")).toBe("apple");
  expect(() => toFruit("grape")).toThrow("果物ではありません: grape");
  expectTypeOf(toFruit).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(toFruit).returns.toEqualTypeOf<Fruit>();
});

test("fruitList の確認", () => {
  expect(fruitList([" Apple ", "x", "banana", "apple"])).toStrictEqual([
    "apple",
    "banana",
    "apple",
  ]);
  expect(fruitList(["?"])).toStrictEqual([]);
  expectTypeOf(fruitList).toEqualTypeOf<(values: readonly string[]) => Fruit[]>();
});
