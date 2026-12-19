// このファイルは書き換えないでください
import source from "../src/q03-09-first-words.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { firstWords } from "../src/q03-09-first-words";
test("問9 firstWords", () => {
  expect(firstWords("a b c d", 2)).toBe("a b");
  expect(firstWords("a b c d")).toBe("a");
  expectTypeOf(firstWords).parameters.toEqualTypeOf<[string, number?]>();
  expectTypeOf(firstWords).returns.toEqualTypeOf<string>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "firstWords").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
