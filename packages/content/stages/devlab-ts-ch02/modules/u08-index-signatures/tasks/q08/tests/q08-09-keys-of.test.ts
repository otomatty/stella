// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { keysOf, availableKeys } from "../src/q08-09-keys-of";
test("問9 keysOf", () => {
  expect(keysOf({ a: 1, b: 2 })).toEqual(["a", "b"]);
  expectTypeOf(keysOf).parameters.toEqualTypeOf<[{ [key: string]: number }]>();
  expectTypeOf(keysOf).returns.toEqualTypeOf<string[]>();
});

test("空の表と数値のようなキー", () => {
  expect(keysOf({})).toStrictEqual([]);
  expect(keysOf({ "2": 0, "1": 5, x: 0 })).toStrictEqual(["1", "2", "x"]);
});

test("availableKeys の確認", () => {
  expect(availableKeys({ pen: 3, book: 1, bag: 2 }, 2)).toStrictEqual(["pen", "bag"]);
  expect(availableKeys({}, 0)).toStrictEqual([]);
  expect(availableKeys({ z: 0, a: 4 }, 0)).toStrictEqual(["z", "a"]);
  expectTypeOf(availableKeys).toEqualTypeOf<
    (stock: { [key: string]: number }, minimum: number) => string[]
  >();
});
