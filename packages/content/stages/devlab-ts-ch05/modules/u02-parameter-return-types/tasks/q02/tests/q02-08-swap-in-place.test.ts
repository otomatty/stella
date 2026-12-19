// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { swapInPlace } from "../src/q02-08-swap-in-place";
test("問8 swapInPlace", () => {
  const items = ["a", "b", "c"];
  swapInPlace(items, 0, 2);
  expect(items).toEqual(["c", "b", "a"]);
  expect(() => {
    swapInPlace(items, 0, 5);
  }).toThrow(Error);
  expectTypeOf(swapInPlace).parameters.toEqualTypeOf<[string[], number, number]>();
  expectTypeOf(swapInPlace).returns.toBeVoid();
});

test("境界と組み合わせ", () => {
  const values = ["a", "b"];
  expect(() => {
    swapInPlace(values, 0, 4);
  }).toThrow(Error);
  expect(values).toStrictEqual(["a", "b"]);
  swapInPlace(values, 0, 0);
  expect(values).toStrictEqual(["a", "b"]);
});
