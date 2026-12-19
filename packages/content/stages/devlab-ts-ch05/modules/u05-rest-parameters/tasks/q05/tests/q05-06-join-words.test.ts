// このファイルは書き換えないでください
import source from "../src/q05-06-join-words.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { joinWords } from "../src/q05-06-join-words";
test("問6 joinWords", () => {
  expect(joinWords("-", "a", "b", "c")).toBe("a-b-c");
  expect(joinWords("-")).toBe("");
  expectTypeOf(joinWords).parameters.toEqualTypeOf<[string, ...string[]]>();
  expectTypeOf(joinWords).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(joinWords("+")).toBe("");
  expect(joinWords("", "a", "b")).toBe("ab");
});

test("引数の書き方を確かめる", () => {
  expect(declaration(source, "joinWords").params.some((p) => p.type === "RestElement")).toBe(true);
});
