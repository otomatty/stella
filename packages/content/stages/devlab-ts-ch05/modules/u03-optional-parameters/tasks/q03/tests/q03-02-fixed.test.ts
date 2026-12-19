// このファイルは書き換えないでください
import source from "../src/q03-02-fixed.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { fixed } from "../src/q03-02-fixed";
test("問2 fixed", () => {
  expect(fixed(3.14159, 2)).toBe("3.14");
  expect(fixed(3.6)).toBe("4");
  expectTypeOf(fixed).parameters.toEqualTypeOf<[number, number?]>();
  expectTypeOf(fixed).returns.toEqualTypeOf<string>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "fixed").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
