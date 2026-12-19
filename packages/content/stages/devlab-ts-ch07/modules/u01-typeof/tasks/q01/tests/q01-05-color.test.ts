// このファイルは書き換えないでください
import source from "../src/q01-05-color.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Color } from "../src/q01-05-color";
test("問5 Color", () => {
  expectTypeOf<Color>().toEqualTypeOf<"red" | "green" | "blue">();
});

test("指定された型の作り方を確認する", () => {
  const tagsColor = typeOperators(source, "Color");
  expect(tagsColor, "Color").toContain("typeof COLORS");
  expect(tagsColor, "Color").toContain("[]");
});
