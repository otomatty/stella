// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { parkingFee, parkingTotal } from "../src/q01-15-parking-fee";
test("問15 parkingFee", () => {
  expect(parkingFee(30)).toBe(0);
  expect(parkingFee(31)).toBe(400);
  expect(parkingFee(60)).toBe(400);
  expect(parkingFee(61)).toBe(600);
  expectTypeOf(parkingFee).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(parkingFee).returns.toEqualTypeOf<number>();
});

test("parkingTotal の確認", () => {
  expect(parkingTotal(61, { freeMinutes: 30 })).toBe(400);
  expect(parkingTotal(60, { freeMinutes: 30 })).toBe(0);
  expect(parkingTotal(91, { cap: 0 })).toBe(0);
  expect(parkingTotal(61, {})).toBe(600);
  expectTypeOf(parkingTotal).toEqualTypeOf<
    (minutes: number, options: { freeMinutes?: number; cap?: number }) => number
  >();
});
