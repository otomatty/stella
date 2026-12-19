// このファイルは書き換えないでください
import source from "../src/q04-06-bracket.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { bracket } from "../src/q04-06-bracket";
test("問6 bracket", () => {
  expect(bracket("a")).toBe("[a]");
  expect(bracket("a", "(", ")")).toBe("(a)");
  expectTypeOf(bracket).parameters.toEqualTypeOf<[string, string?, string?]>();
  expectTypeOf(bracket).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(bracket("a", undefined, ")")).toBe("[a)");
  expect(bracket("a", "", "")).toBe("a");
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "bracket").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(2);
});
