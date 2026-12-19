// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { definedOnly, meanDefined } from "../src/q09-12-defined-only";
test("問12 definedOnly", () => {
  expect(definedOnly([1, undefined, 2])).toEqual([1, 2]);
  expectTypeOf(definedOnly).parameters.toEqualTypeOf<[readonly (number | undefined)[]]>();
  expectTypeOf(definedOnly).returns.toEqualTypeOf<number[]>();
});

test("meanDefined の確認", () => {
  expect(meanDefined([undefined, 0, -1, 3, NaN], 0)).toBe(1.5);
  expect(meanDefined([-1, 1])).toBe(0);
  expect(meanDefined([undefined, NaN])).toBeUndefined();
  expectTypeOf(meanDefined).toEqualTypeOf<
    (values: readonly (number | undefined)[], min?: number) => number | undefined
  >();
});
