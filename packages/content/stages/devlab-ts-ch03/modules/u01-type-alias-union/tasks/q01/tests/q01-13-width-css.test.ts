// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { widthCss, type Width, layoutWidth } from "../src/q01-13-width-css";
test("問13 widthCss", () => {
  expectTypeOf<Width>().toEqualTypeOf<number | "auto">();
  expect(widthCss(100)).toBe("100px");

  expectTypeOf(widthCss).parameters.toEqualTypeOf<[Width]>();
  expectTypeOf(widthCss).returns.toEqualTypeOf<string>();
});

test("0と自動指定を区別する", () => {
  expect(widthCss(0)).toBe("0px");
  expect(widthCss(2.5)).toBe("2.5px");
  expect(widthCss("auto")).toBe("auto");
});

test("layoutWidth の確認", () => {
  expect(layoutWidth({ max: 120, width: 130 })).toBe("120px");
  expect(layoutWidth({ max: 8, width: -1 })).toBe("0px");
  expect(layoutWidth({ max: 10 })).toBe("auto");
  expect(layoutWidth({ max: 10, width: "auto" })).toBe("auto");
  expect(layoutWidth({ max: 5, width: 0 })).toBe("0px");
  expectTypeOf(layoutWidth).toEqualTypeOf<(value: { width?: Width; max: number }) => string>();
});
