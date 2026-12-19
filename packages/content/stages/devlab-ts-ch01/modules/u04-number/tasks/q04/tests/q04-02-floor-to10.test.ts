// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { floorTo10 } from "../src/q04-02-floor-to10";
test("問2 floorTo10", () => {
  expect(floorTo10(123)).toBe(120);

  expectTypeOf(floorTo10).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(floorTo10).returns.toEqualTypeOf<number>();
});

test("10の倍数の直前と直後", () => {
  expect(floorTo10(9)).toBe(0);
  expect(floorTo10(10)).toBe(10);
  expect(floorTo10(11)).toBe(10);
});
