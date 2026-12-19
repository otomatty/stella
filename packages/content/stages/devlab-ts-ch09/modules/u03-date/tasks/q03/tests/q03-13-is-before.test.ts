// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isBefore, firstAfter } from "../src/q03-13-is-before";
test("問13 isBefore", () => {
  expect(isBefore(new Date(2026, 3, 1, 9), new Date(2026, 3, 1, 10))).toBe(true);
  expect(isBefore(new Date(2026, 3, 1, 10), new Date(2026, 3, 1, 10))).toBe(false);
  expectTypeOf(isBefore).parameters.toEqualTypeOf<[Date, Date]>();
  expectTypeOf(isBefore).returns.toEqualTypeOf<boolean>();
});

test("firstAfter の確認", () => {
  expectTypeOf(firstAfter).toEqualTypeOf<
    (dates: readonly Date[], threshold: Date) => Date | undefined
  >();
  const d = new Date(1001);
  const x = firstAfter([new Date(2000), d, new Date(1000)], new Date(1000));
  expect(x).toEqual(d);
  expect(x).not.toBe(d);
  expect(firstAfter([d], d)).toBeUndefined();
  expect(firstAfter([], d)).toBeUndefined();
});
