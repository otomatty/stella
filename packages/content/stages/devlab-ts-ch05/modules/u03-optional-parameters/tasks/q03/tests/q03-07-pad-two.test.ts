// このファイルは書き換えないでください
import source from "../src/q03-07-pad-two.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { padTwo } from "../src/q03-07-pad-two";
test("問7 padTwo", () => {
  expect(padTwo(5)).toBe("05");
  expect(padTwo(5, 4)).toBe("0005");
  expectTypeOf(padTwo).parameters.toEqualTypeOf<[number, number?]>();
  expectTypeOf(padTwo).returns.toEqualTypeOf<string>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "padTwo").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
