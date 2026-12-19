// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { pickNumbers, appendFinite } from "../src/q02-17-pick-numbers";
test("問17 pickNumbers", () => {
  expect(pickNumbers([1, "a", 2])).toEqual([1, 2]);
  expectTypeOf(pickNumbers).parameters.toEqualTypeOf<[readonly (string | number)[]]>();
  expectTypeOf(pickNumbers).returns.toEqualTypeOf<number[]>();
});

test("appendFinite の確認", () => {
  expect(appendFinite([], ["2", 2, 0, 2, Infinity])).toBe(2);
  expect(appendFinite([1], [1, "1"])).toBe(0);
  expectTypeOf(appendFinite).toEqualTypeOf<
    (target: number[], values: readonly (number | string)[]) => number
  >();
  const a = [1];
  expect(appendFinite(a, Object.freeze([NaN, 0, -3, -3]))).toBe(2);
  expect(a).toStrictEqual([1, 0, -3]);
});
