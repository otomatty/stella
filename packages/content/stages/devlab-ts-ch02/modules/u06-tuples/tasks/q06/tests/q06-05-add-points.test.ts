// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { addPoints } from "../src/q06-05-add-points";
test("問5 addPoints", () => {
  expect(addPoints([1, 2], [3, 4])).toEqual([4, 6]);
  expectTypeOf(addPoints).parameters.toEqualTypeOf<[[number, number], [number, number]]>();
  expectTypeOf(addPoints).returns.toEqualTypeOf<[number, number]>();
});

test("x と y で符号が異なる場合", () => {
  expect(addPoints([1, -2], [-1, 3])).toStrictEqual([0, 1]);
  expect(addPoints([-1, -3], [0, -2])).toStrictEqual([-1, -5]);
});
