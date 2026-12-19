// このファイルは書き換えないでください
import source from "../src/q06-09-sum-of-pair.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { sumOfPair, weighted } from "../src/q06-09-sum-of-pair";
test("問9 sumOfPair", () => {
  expect(sumOfPair({ a: 2, b: 5 })).toBe(7);
  expectTypeOf(sumOfPair).parameters.toEqualTypeOf<[{ a: number; b: number }]>();
  expectTypeOf(sumOfPair).returns.toEqualTypeOf<number>();
});

test("weighted の確認", () => {
  expect(weighted({ a: 2, b: 5 }, 3)).toBe(21);
  expect(weighted({ a: -2, b: 1 })).toBe(-1);
  expect(weighted({ a: 2, b: 3 }, 0)).toBe(0);

  expectTypeOf(weighted).toEqualTypeOf<
    (values: { a: number; b: number }, scale?: number) => number
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "sumOfPair").params.filter((p) => p.type === "ObjectPattern").length,
  ).toBeGreaterThanOrEqual(1);
});
