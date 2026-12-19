// このファイルは書き換えないでください
import source from "../src/q03-04-repeat-once.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { repeatOnce } from "../src/q03-04-repeat-once";
test("問4 repeatOnce", () => {
  expect(repeatOnce("ab")).toBe("ab");
  expect(repeatOnce("ab", 3)).toBe("ababab");
  expectTypeOf(repeatOnce).parameters.toEqualTypeOf<[string, number?]>();
  expectTypeOf(repeatOnce).returns.toEqualTypeOf<string>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "repeatOnce").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
