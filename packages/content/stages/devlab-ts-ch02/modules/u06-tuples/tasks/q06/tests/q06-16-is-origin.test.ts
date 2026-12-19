// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isOrigin, returnCount } from "../src/q06-16-is-origin";
test("問16 isOrigin", () => {
  expect(isOrigin([0, 0])).toBe(true);
  expect(isOrigin([0, 1])).toBe(false);
  expectTypeOf(isOrigin).parameters.toEqualTypeOf<[[number, number]]>();
  expectTypeOf(isOrigin).returns.toEqualTypeOf<boolean>();
});

test("returnCount の確認", () => {
  expect(
    returnCount([
      [1, 2],
      [-1, -2],
      [0, 0],
    ]),
  ).toBe(2);
  expect(
    returnCount([
      [1, 0],
      [0, -1],
      [-1, 1],
    ]),
  ).toBe(1);
  expect(returnCount([])).toBe(0);
  expect(
    returnCount([
      [1, 2],
      [0, 0],
    ]),
  ).toBe(0);
  expectTypeOf(returnCount).toEqualTypeOf<(steps: readonly [number, number][]) => number>();
});
