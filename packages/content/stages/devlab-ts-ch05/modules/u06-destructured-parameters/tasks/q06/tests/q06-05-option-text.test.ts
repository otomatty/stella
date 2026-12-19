// このファイルは書き換えないでください
import source from "../src/q06-05-option-text.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { optionText } from "../src/q06-05-option-text";
test("問5 optionText", () => {
  expect(optionText({ color: "red" })).toBe("M/red");
  expect(optionText({})).toBe("M/black");
  expectTypeOf(optionText).parameters.toEqualTypeOf<[{ size?: string; color?: string }]>();
  expectTypeOf(optionText).returns.toEqualTypeOf<string>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "optionText").params.filter((p) => p.type === "ObjectPattern").length,
  ).toBeGreaterThanOrEqual(1);
});
