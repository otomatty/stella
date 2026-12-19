// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { taxiFare, splitTaxi } from "../src/q01-19-taxi-fare";
test("問19 taxiFare", () => {
  expect(taxiFare(1000, 23)).toBe(1200);
  expect(taxiFare(1000, 4)).toBe(1200);
  expect(taxiFare(1000, 5)).toBe(1000);
  expect(taxiFare(1000, 21)).toBe(1000);
  expectTypeOf(taxiFare).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(taxiFare).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(taxiFare(103, 22)).toBe(124);
  expect(taxiFare(103, 4)).toBe(124);
  expect(taxiFare(103, 5)).toBe(103);
  expect(taxiFare(103, 21)).toBe(103);
});

test("splitTaxi の確認", () => {
  expect(splitTaxi(103, 22, 3, 10)).toBe(38);
  expect(splitTaxi(100, 5, 3, 0)).toBe(34);
  expect(splitTaxi(90, 3, 2, 200)).toBe(0);
  expect(() => splitTaxi(500, 8, 0, 0)).toThrow(Error);
  expectTypeOf(splitTaxi).toEqualTypeOf<
    (fare: number, hour: number, people: number, coupon: number) => number
  >();
});
