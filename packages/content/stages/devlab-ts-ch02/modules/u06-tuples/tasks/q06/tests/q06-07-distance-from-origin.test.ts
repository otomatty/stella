// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { distanceFromOrigin } from "../src/q06-07-distance-from-origin";
test("問7 distanceFromOrigin", () => {
  expect(distanceFromOrigin([3, 4])).toBe(5);

  expectTypeOf(distanceFromOrigin).parameters.toEqualTypeOf<[[number, number]]>();
  expectTypeOf(distanceFromOrigin).returns.toEqualTypeOf<number>();
});

test("原点と第3象限", () => {
  expect(distanceFromOrigin([0, 0])).toBe(0);
  expect(distanceFromOrigin([-5, -12])).toBeCloseTo(13);
});
