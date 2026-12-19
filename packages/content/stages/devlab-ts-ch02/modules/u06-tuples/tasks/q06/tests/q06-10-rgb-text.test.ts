// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { rgbText, boundedRgb } from "../src/q06-10-rgb-text";
test("問10 rgbText", () => {
  expect(rgbText([255, 0, 0])).toBe("rgb(255, 0, 0)");
  expectTypeOf(rgbText).parameters.toEqualTypeOf<[[number, number, number]]>();
  expectTypeOf(rgbText).returns.toEqualTypeOf<string>();
});

test("boundedRgb の確認", () => {
  expect(boundedRgb([-1, 10, 280])).toBe("rgb(0, 10, 255)");
  expect(boundedRgb([100, 500, -30])).toBe("rgb(100, 255, 0)");
  expectTypeOf(boundedRgb).toEqualTypeOf<(color: [number, number, number]) => string>();
});
