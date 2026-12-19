// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { NumberRange } from "../src/q01-16-number-range";

test("問16 NumberRange", () => {
  const r = new NumberRange(3, 7);
  expect(r.includes(3)).toBe(true);
  expect(r.includes(8)).toBe(false);
  expect(r.size()).toBe(5);
  expectTypeOf(NumberRange).constructorParameters.toEqualTypeOf<[start: number, end: number]>();
  expectTypeOf<NumberRange["includes"]>().toEqualTypeOf<(n: number) => boolean>();
  expectTypeOf<NumberRange["size"]>().toEqualTypeOf<() => number>();
});

test("状態の変化と境界", () => {
  const log: number[] = [];
  const r = new NumberRange(-1, 2);
  expect(
    r.select((n) => {
      log.push(n);
      return n % 2 === 0;
    }),
  ).toStrictEqual([0, 2]);
  expect(log).toStrictEqual([-1, 0, 1, 2]);
  expect(new NumberRange(0, 0).select(() => false)).toStrictEqual([]);
  expect(r.size()).toBe(4);
});
