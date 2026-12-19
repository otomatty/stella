// このファイルは書き換えないでください
import source from "../src/q02-10-color-code.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { colorCode, swatches, COLOR_CODES } from "../src/q02-10-color-code";
test("問10 colorCode", () => {
  expect(colorCode("green")).toBe("#00ff00");
  expectTypeOf(colorCode).parameters.toEqualTypeOf<["red" | "green" | "blue"]>();
  expectTypeOf(colorCode).returns.toEqualTypeOf<string>();
});

test("swatches の確認", () => {
  expect(swatches(["blue", "red", "blue"])).toStrictEqual(["#0000ff", "#ff0000", "#0000ff"]);
  expect(swatches([])).toStrictEqual([]);
  expectTypeOf(swatches).toEqualTypeOf<
    (names: readonly (keyof typeof COLOR_CODES)[]) => string[]
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagscolorCode = typeOperators(source, "colorCode");
  expect(tagscolorCode, "colorCode").toContain("keyof");
  expect(tagscolorCode, "colorCode").toContain("typeof COLOR_CODES");
});
