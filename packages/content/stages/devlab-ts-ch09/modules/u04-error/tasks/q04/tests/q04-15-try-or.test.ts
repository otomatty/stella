// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { tryOr, sumWithFallback } from "../src/q04-15-try-or";
// Error でないものを投げる関数
const throwText = (): number => {
  // eslint-disable-next-line @typescript-eslint/only-throw-error -- Error でないものが投げられる場合を作る
  throw "文字列";
};
test("問15 tryOr", () => {
  expect(tryOr(() => 5, 0)).toBe(5);
  expect(tryOr(() => Number(JSON.parse("{")), 0)).toBe(0);
  expect(tryOr(throwText, -1)).toBe(-1);
  expectTypeOf(tryOr).parameters.toEqualTypeOf<[() => number, number]>();
  expectTypeOf(tryOr).returns.toEqualTypeOf<number>();
});

test("sumWithFallback の確認", () => {
  expectTypeOf(sumWithFallback).toEqualTypeOf<
    (
      tasks: ReadonlyMap<string, () => number>,
      fallback: number,
    ) => { total: number; failed: string[] }
  >();
  const jobs = new Map<string, () => number>([
    ["a", () => 3],
    [
      "b",
      () => {
        throw new Error("x");
      },
    ],
    ["c", () => 0],
  ]);
  expect(sumWithFallback(jobs, 3)).toStrictEqual({ total: 6, failed: ["b"] });
  expect(sumWithFallback(new Map(), 0)).toStrictEqual({ total: 0, failed: [] });
});
