// このファイルは書き換えないでください
import source from "../src/q02-04-color-name.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type ColorName } from "../src/q02-04-color-name";
test("問4 ColorName", () => {
  expectTypeOf<ColorName>().toEqualTypeOf<"red" | "green" | "blue">();
});

test("指定された型の作り方を確認する", () => {
  const tagsColorName = typeOperators(source, "ColorName");
  expect(tagsColorName, "ColorName").toContain("keyof");
  expect(tagsColorName, "ColorName").toContain("typeof COLOR_CODES");
});
