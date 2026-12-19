// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { roundOff } from "../src/q04-01-round-off";
test("問1 roundOff", () => {
  expect(roundOff(2.5)).toBe(3);
  expect(roundOff(2.4)).toBe(2);
  expectTypeOf(roundOff).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(roundOff).returns.toEqualTypeOf<number>();
});

test("小数が0.5をまたぐとき", () => {
  expect(roundOff(0.49)).toBe(0);
  expect(roundOff(0.5)).toBe(1);
  expect(roundOff(-1.2)).toBe(-1);
});
