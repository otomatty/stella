// このファイルは書き換えないでください
import source from "../src/q05-17-max-of-array.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { maxOfArray, rowMaxima } from "../src/q05-17-max-of-array";
test("問17 maxOfArray", () => {
  expect(maxOfArray([3, 9, 2])).toBe(9);
  expect(() => maxOfArray([])).toThrow(Error);
  expectTypeOf(maxOfArray).parameters.toEqualTypeOf<[readonly number[]]>();
  expectTypeOf(maxOfArray).returns.toEqualTypeOf<number>();
});

test("rowMaxima の確認", () => {
  expect(rowMaxima([-3, -5], [], [2, 7])).toStrictEqual([-3, undefined, 7]);
  expect(rowMaxima(Object.freeze([0]))).toStrictEqual([0]);
  expect(rowMaxima()).toStrictEqual([]);
  expectTypeOf(rowMaxima).toEqualTypeOf<
    (...rows: (readonly number[])[]) => (number | undefined)[]
  >();
});

test("引数の書き方を確かめる", () => {
  expect(nodes(declaration(source, "maxOfArray").body, "SpreadElement").length).toBeGreaterThan(0);
});
