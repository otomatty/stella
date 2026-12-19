// このファイルは書き換えないでください
import source from "../src/q01-11-km-to-miles.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { kmToMiles, roundTripMiles } from "../src/q01-11-km-to-miles";
test("問11 kmToMiles", () => {
  expect(kmToMiles(10)).toBe(6.22);
  expect(kmToMiles(0)).toBe(0);
  expectTypeOf(kmToMiles).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(kmToMiles).returns.toEqualTypeOf<number>();
});

test("往路と復路を別々に四捨五入して合計する", () => {
  expect(roundTripMiles(1, 1)).toBe(1.24);
  expect(roundTripMiles(2, 2)).toBe(2.48);
  expect(roundTripMiles(10, 0)).toBe(6.22);
  expect(roundTripMiles(0, 0)).toBe(0);
  expectTypeOf(roundTripMiles).toEqualTypeOf<(outKm: number, backKm: number) => number>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "kmToMiles").kind).toBe("FunctionExpression");
  expect(functionKind(source, "roundTripMiles").kind).toBe("FunctionExpression");
});
