// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { makeValidator, rangeStats } from "../src/q08-17-make-validator";
test("問17 makeValidator", () => {
  const isValid = makeValidator(1, 10);
  expect(isValid(5)).toBe(true);
  expect(isValid(11)).toBe(false);
  expectTypeOf(makeValidator).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(makeValidator).returns.toEqualTypeOf<(n: number) => boolean>();
});

test("rangeStats の確認", () => {
  expectTypeOf(rangeStats).toEqualTypeOf<
    (min: number, max: number) => (n: number) => { inside: number; outside: number }
  >();
  const a = rangeStats(1, 3);
  const b = rangeStats(-1, 0);
  const first = a(1);
  expect(a(3)).toStrictEqual({ inside: 2, outside: 0 });
  expect(a(0)).toStrictEqual({ inside: 2, outside: 1 });
  expect(b(1)).toStrictEqual({ inside: 0, outside: 1 });
  expect(first).toStrictEqual({ inside: 1, outside: 0 });
});
