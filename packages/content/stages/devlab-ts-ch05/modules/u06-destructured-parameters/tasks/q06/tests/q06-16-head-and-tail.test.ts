// このファイルは書き換えないでください
import source from "../src/q06-16-head-and-tail.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { headAndTail, sumTails } from "../src/q06-16-head-and-tail";
test("問16 headAndTail", () => {
  expect(headAndTail([1, 2, 3])).toEqual({ head: 1, tail: [2, 3] });
  expect(headAndTail([])).toEqual({ head: undefined, tail: [] });
  expectTypeOf(headAndTail).parameters.toEqualTypeOf<[readonly number[]]>();
  expectTypeOf(headAndTail).returns.toEqualTypeOf<{ head: number | undefined; tail: number[] }>();
});

test("sumTails の確認", () => {
  expect(sumTails(Object.freeze([9, 2, 3]), [2], [], [1, -1])).toStrictEqual([5, 0, 0, -1]);
  expect(sumTails()).toStrictEqual([]);
  expect(sumTails([0, 3, 0])).toStrictEqual([3]);
  expectTypeOf(sumTails).toEqualTypeOf<(...rows: (readonly number[])[]) => number[]>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "headAndTail").params.filter((p) => p.type === "ArrayPattern").length,
  ).toBeGreaterThanOrEqual(1);
});
