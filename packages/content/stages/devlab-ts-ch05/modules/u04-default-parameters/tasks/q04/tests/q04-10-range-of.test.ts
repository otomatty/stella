// このファイルは書き換えないでください
import source from "../src/q04-10-range-of.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { rangeOf, pages } from "../src/q04-10-range-of";
test("問10 rangeOf", () => {
  expect(rangeOf(3)).toEqual([0, 1, 2]);
  expect(rangeOf(10, 2, 3)).toEqual([2, 5, 8]);
  expectTypeOf(rangeOf).parameters.toEqualTypeOf<[number, number?, number?]>();
  expectTypeOf(rangeOf).returns.toEqualTypeOf<number[]>();
});

test("境界と組み合わせ", () => {
  expect(rangeOf(6, undefined, 2)).toStrictEqual([0, 2, 4]);
  expect(() => rangeOf(0, 1, 0)).toThrow(Error);
  expect(() => rangeOf(1, 2, -1)).toThrow(Error);
  expect(() => rangeOf(3, 4, 0.5)).toThrow(Error);
});

test("pages の確認", () => {
  expect(pages(21)).toStrictEqual([1, 2, 3]);
  expect(pages(21, undefined, 2)).toStrictEqual([2, 3]);
  expect(pages(10, 5, 3)).toStrictEqual([]);
  expect(pages(0)).toStrictEqual([]);

  expectTypeOf(pages).toEqualTypeOf<
    (total: number, perPage?: number, start?: number) => number[]
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "rangeOf").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(2);
});
