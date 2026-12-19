// このファイルは書き換えないでください
import source from "../src/q01-07-is-weekend-day.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isWeekendDay, travelPrice } from "../src/q01-07-is-weekend-day";
test("問7 isWeekendDay", () => {
  expect(isWeekendDay(6)).toBe(true);
  expect(isWeekendDay(3)).toBe(false);
  expectTypeOf(isWeekendDay).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(isWeekendDay).returns.toEqualTypeOf<boolean>();
});

test("travelPrice の確認", () => {
  expect(travelPrice(0, 101)).toBe(50);
  expect(travelPrice(3, 101)).toBe(101);
  expect(() => travelPrice(7, 120)).toThrow(Error);
  expectTypeOf(travelPrice).toEqualTypeOf<(day: number, base: number) => number>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "isWeekendDay").kind).toBe("FunctionDeclaration");
  expect(functionKind(source, "travelPrice").kind).toBe("FunctionDeclaration");
});
