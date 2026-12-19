// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { makeTimes } from "../src/q08-02-make-times";
test("問2 makeTimes", () => {
  expect(makeTimes(2)(5)).toBe(10);
  expectTypeOf(makeTimes).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(makeTimes).returns.toEqualTypeOf<(x: number) => number>();
});

test("値が混ざらず、それぞれの倍率を覚える", () => {
  const double = makeTimes(2);
  const invert = makeTimes(-1);
  expect(double(-4)).toBe(-8);
  expect(invert(4)).toBe(-4);
  expect(double(0)).toBe(0);
});
