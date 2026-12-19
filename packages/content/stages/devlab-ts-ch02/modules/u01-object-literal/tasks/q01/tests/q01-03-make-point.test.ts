// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { makePoint } from "../src/q01-03-make-point";
test("問3 makePoint", () => {
  expect(makePoint(1, 2)).toEqual({ x: 1, y: 2 });
  expectTypeOf(makePoint).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(makePoint).returns.toEqualTypeOf<{ x: number; y: number }>();
});

test("xとyの順を保つ", () => {
  expect(makePoint(-1, 0)).toStrictEqual({ x: -1, y: 0 });
  expect(makePoint(2.5, -5)).toStrictEqual({ x: 2.5, y: -5 });
});
