// このファイルは書き換えないでください
import source from "../src/q03-13-is-long-enough.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isLongEnough, allowedNames } from "../src/q03-13-is-long-enough";
test("問13 isLongEnough", () => {
  expect(isLongEnough("abcdefgh")).toBe(true);
  expect(isLongEnough("abc")).toBe(false);
  expect(isLongEnough("abc", 3)).toBe(true);
  expectTypeOf(isLongEnough).parameters.toEqualTypeOf<[string, number?]>();
  expectTypeOf(isLongEnough).returns.toEqualTypeOf<boolean>();
});

test("境界と組み合わせ", () => {
  expect(isLongEnough("", 0)).toBe(true);
});

test("allowedNames の確認", () => {
  expect(allowedNames([" ab ", "a", "ab", "xyz"], 2)).toStrictEqual(["ab", "xyz"]);
  expect(allowedNames(["", "あ"], 0)).toStrictEqual(["", "あ"]);
  expect(allowedNames(["abcdefg", "abcdefgh"])).toStrictEqual(["abcdefgh"]);
  expectTypeOf(allowedNames).toEqualTypeOf<(names: readonly string[], min?: number) => string[]>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "isLongEnough").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
