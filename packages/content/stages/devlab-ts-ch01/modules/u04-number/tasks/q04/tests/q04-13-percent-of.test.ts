// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { percentOf, progress } from "../src/q04-13-percent-of";
test("問13 percentOf", () => {
  expect(percentOf(1, 3)).toBe(33);
  expect(percentOf(2, 3)).toBe(67);
  expect(percentOf(5, 5)).toBe(100);
  expectTypeOf(percentOf).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(percentOf).returns.toEqualTypeOf<number>();
});

test("50%の前後と100%を超える場合", () => {
  expect(percentOf(1, 2)).toBe(50);
  expect(percentOf(1, 8)).toBe(13);
  expect(percentOf(5, 4)).toBe(125);
});

test("progress の確認", () => {
  expect(progress(2, 3)).toBe("67%");
  expect(progress(7, 5)).toBe("100%");
  expect(progress(-1, 5)).toBe("0%");
  expect(progress(1, 0)).toBe("不明");
  expect(progress(NaN, 1)).toBe("不明");
  expect(progress(1, Infinity)).toBe("不明");
  expectTypeOf(progress).toEqualTypeOf<(part: number, total: number) => string>();
});
