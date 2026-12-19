// このファイルは書き換えないでください
import source from "../src/q03-12-tag-text.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { tagText, tagLine } from "../src/q03-12-tag-text";
test("問12 tagText", () => {
  expect(tagText("重要", "red")).toBe("<重要:red>");
  expect(tagText("メモ")).toBe("<メモ>");
  expectTypeOf(tagText).parameters.toEqualTypeOf<[string, string?]>();
  expectTypeOf(tagText).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(tagText("note", "")).toBe("<note:>");
});

test("tagLine の確認", () => {
  expect(tagLine([" 写真 ", "", "犬"], "青")).toBe("<写真:青> <犬:青>");
  expect(tagLine(["a", "b"])).toBe("<a> <b>");
  expect(tagLine(["ab"], "")).toBe("<ab:>");
  expect(tagLine([" ", ""])).toBe("");
  expectTypeOf(tagLine).toEqualTypeOf<(names: readonly string[], color?: string) => string>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "tagText").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
