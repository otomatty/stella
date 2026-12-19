// このファイルは書き換えないでください
import source from "../src/q04-05-stars.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { stars } from "../src/q04-05-stars";
test("問5 stars", () => {
  expect(stars()).toBe("***");
  expect(stars("#", 5)).toBe("#####");
  expectTypeOf(stars).parameters.toEqualTypeOf<[string?, number?]>();
  expectTypeOf(stars).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(stars(undefined, 0)).toBe("");
  expect(stars("", 2)).toBe("");
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "stars").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(2);
});
