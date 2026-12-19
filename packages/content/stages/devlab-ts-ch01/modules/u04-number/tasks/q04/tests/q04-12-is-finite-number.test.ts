// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isFiniteNumber, usableRoot } from "../src/q04-12-is-finite-number";
test("問12 isFiniteNumber", () => {
  expect(isFiniteNumber(1.5)).toBe(true);
  expect(isFiniteNumber(NaN)).toBe(false);

  expectTypeOf(isFiniteNumber).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(isFiniteNumber).returns.toEqualTypeOf<boolean>();
});

test("有限の端と負の無限大", () => {
  expect(isFiniteNumber(Number.MAX_VALUE)).toBe(true);
  expect(isFiniteNumber(0)).toBe(true);
  expect(isFiniteNumber(-Infinity)).toBe(false);
});

test("usableRoot の確認", () => {
  expect(usableRoot(25)).toBe(5);
  expect(usableRoot(0)).toBe(0);
  expect(usableRoot(-1)).toBeUndefined();
  expect(usableRoot(NaN)).toBeUndefined();
  expect(usableRoot(Infinity)).toBeUndefined();
  expectTypeOf(usableRoot).toEqualTypeOf<(n: number) => number | undefined>();
});
