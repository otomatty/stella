// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { scalePoint } from "../src/q06-06-scale-point";
test("問6 scalePoint", () => {
  expect(scalePoint([1, 2], 3)).toEqual([3, 6]);
  expectTypeOf(scalePoint).parameters.toEqualTypeOf<[[number, number], number]>();
  expectTypeOf(scalePoint).returns.toEqualTypeOf<[number, number]>();
});

test("負の座標と倍率", () => {
  expect(scalePoint([4, -2], 0.5)).toStrictEqual([2, -1]);
  expect(scalePoint([-1, 2], -1)).toStrictEqual([1, -2]);
});
