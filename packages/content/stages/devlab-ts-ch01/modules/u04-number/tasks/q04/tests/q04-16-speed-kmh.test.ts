// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { speedKmh } from "../src/q04-16-speed-kmh";
test("問16 speedKmh", () => {
  expect(speedKmh(100, 11)).toBe(32.7);
  expect(speedKmh(0, 2)).toBe(0);
  expect(speedKmh(1000, 0)).toBeUndefined();
  expect(speedKmh(NaN, 30)).toBeUndefined();
  expect(speedKmh(50, Infinity)).toBeUndefined();
  expect(speedKmh(-1, 3)).toBeUndefined();
  expectTypeOf(speedKmh).toEqualTypeOf<(meters: number, seconds: number) => number | undefined>();
});
