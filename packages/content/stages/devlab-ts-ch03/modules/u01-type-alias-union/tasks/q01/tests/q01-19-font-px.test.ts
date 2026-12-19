// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { fontPx, type FontSize, fontLabels } from "../src/q01-19-font-px";
test("問19 fontPx", () => {
  expectTypeOf<FontSize>().toEqualTypeOf<number | "S" | "M" | "L">();
  expect(fontPx("S")).toBe(12);
  expect(fontPx("M")).toBe(16);
  expect(fontPx("L")).toBe(20);
  expect(fontPx(18)).toBe(18);
  expectTypeOf(fontPx).parameters.toEqualTypeOf<[FontSize]>();
  expectTypeOf(fontPx).returns.toEqualTypeOf<number>();
});

test("fontLabels の確認", () => {
  expect(fontLabels(["S", 15, "L", 50], { zoom: 1.5 })).toStrictEqual([
    "18px",
    "23px",
    "30px",
    "40px",
  ]);
  expect(fontLabels(["M"], {})).toStrictEqual(["16px"]);
  expect(fontLabels([12], { zoom: 0 })).toStrictEqual(["8px"]);
  expect(fontLabels([], {})).toStrictEqual([]);
  expectTypeOf(fontLabels).toEqualTypeOf<
    (sizes: readonly FontSize[], options: { zoom?: number }) => string[]
  >();
});
