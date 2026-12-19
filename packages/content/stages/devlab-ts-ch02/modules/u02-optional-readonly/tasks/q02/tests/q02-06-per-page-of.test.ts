// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { perPageOf, pageCount } from "../src/q02-06-per-page-of";
test("問6 perPageOf", () => {
  expect(perPageOf({ perPage: 50 })).toBe(50);
  expect(perPageOf({ perPage: 0 })).toBe(0);
  expect(perPageOf({})).toBe(20);
  expectTypeOf(perPageOf).parameters.toEqualTypeOf<[{ perPage?: number }]>();
  expectTypeOf(perPageOf).returns.toEqualTypeOf<number>();
});

test("読み取り専用の1件設定を変えない", () => {
  expect(perPageOf(Object.freeze({ perPage: 1 }))).toBe(1);
});

test("pageCount の確認", () => {
  expect(pageCount(21, {})).toBe(2);
  expect(pageCount(20, {})).toBe(1);
  expect(pageCount(5, Object.freeze({ perPage: 0 }))).toBe(0);
  expect(pageCount(0, { perPage: 1 })).toBe(0);
  expect(pageCount(6, { perPage: 3 })).toBe(2);
  expectTypeOf(pageCount).toEqualTypeOf<
    (total: number, settings: { perPage?: number }) => number
  >();
});
