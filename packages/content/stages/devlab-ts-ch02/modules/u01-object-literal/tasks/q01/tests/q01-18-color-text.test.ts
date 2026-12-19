// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { colorText, safeColor } from "../src/q01-18-color-text";
test("問18 colorText", () => {
  expect(colorText({ r: 255, g: 0, b: 0 })).toBe("rgb(255, 0, 0)");
  expectTypeOf(colorText).parameters.toEqualTypeOf<[{ r: number; g: number; b: number }]>();
  expectTypeOf(colorText).returns.toEqualTypeOf<string>();
});

test("safeColor の確認", () => {
  expect(safeColor({ r: 0, g: 10, b: 255 })).toBe("rgb(0, 10, 255)");
  expect(safeColor({ r: 256, g: 10, b: 0 })).toBe("範囲外");
  expect(safeColor({ r: 1, g: -1, b: 0 })).toBe("範囲外");
  expect(safeColor({ r: 0, g: 0, b: 3.5 })).toBe("範囲外");
  expectTypeOf(safeColor).toEqualTypeOf<(color: { r: number; g: number; b: number }) => string>();
});
