// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { sumNonNull, meanPresent } from "../src/q03-13-sum-non-null";
test("問13 sumNonNull", () => {
  expect(sumNonNull([1, null, 2])).toBe(3);
  expect(sumNonNull([null])).toBe(0);
  expectTypeOf(sumNonNull).parameters.toEqualTypeOf<[readonly (number | null)[]]>();
  expectTypeOf(sumNonNull).returns.toEqualTypeOf<number>();
});

test("meanPresent の確認", () => {
  expect(meanPresent([0, null, 5])).toBe(2.5);
  expect(meanPresent([0])).toBe(0);
  expect(meanPresent([null, null])).toBe(null);
  expect(meanPresent([])).toBe(null);
  expectTypeOf(meanPresent).toEqualTypeOf<(values: readonly (number | null)[]) => number | null>();
});
