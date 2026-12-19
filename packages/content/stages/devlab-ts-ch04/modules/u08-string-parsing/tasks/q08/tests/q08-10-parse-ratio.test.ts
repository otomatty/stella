// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { parseRatio, applyPercent } from "../src/q08-10-parse-ratio";
test("問10 parseRatio", () => {
  expect(parseRatio("50%")).toBe(0.5);
  expect(parseRatio("100%")).toBe(1);
  expect(() => parseRatio("50")).toThrow("割合ではありません: 50");
  expectTypeOf(parseRatio).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(parseRatio).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(() => parseRatio(" %")).toThrow(Error);
  expect(parseRatio("12.5%")).toBe(0.125);
});

test("applyPercent の確認", () => {
  expect(applyPercent(105, "10%")).toBe(95);
  expect(applyPercent(5, "100%")).toBe(0);
  expect(() => applyPercent(20, "101%")).toThrow(RangeError);
  expect(() => applyPercent(20, "-1%")).toThrow(RangeError);
  expectTypeOf(applyPercent).toEqualTypeOf<(price: number, text: string) => number>();
});
