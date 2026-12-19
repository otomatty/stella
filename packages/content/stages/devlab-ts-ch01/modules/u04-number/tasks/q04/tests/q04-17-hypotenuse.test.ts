// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { hypotenuse, walkingDistance } from "../src/q04-17-hypotenuse";
test("問17 hypotenuse", () => {
  expect(hypotenuse(3, 4)).toBe(5);
  expect(hypotenuse(5, 12)).toBe(13);
  expectTypeOf(hypotenuse).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(hypotenuse).returns.toEqualTypeOf<number>();
});

test("walkingDistance の確認", () => {
  expect(walkingDistance(1, 2, 4, 6)).toBe(7);
  expect(walkingDistance(3, 3, 3, 3)).toBe(0);
  expect(walkingDistance(0, 0, -2, -2)).toBe(4);
  expectTypeOf(walkingDistance).toEqualTypeOf<
    (x1: number, y1: number, x2: number, y2: number) => number
  >();
});
