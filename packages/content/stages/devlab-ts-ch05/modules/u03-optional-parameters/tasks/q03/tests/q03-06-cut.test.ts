// このファイルは書き換えないでください
import source from "../src/q03-06-cut.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { cut } from "../src/q03-06-cut";
test("問6 cut", () => {
  expect(cut("TypeScript入門講座", 6)).toBe("TypeSc…");
  expect(cut("TypeScript入門講座")).toBe("TypeScript…");
  expect(cut("短い")).toBe("短い");
  expectTypeOf(cut).parameters.toEqualTypeOf<[string, number?]>();
  expectTypeOf(cut).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(cut("abc", 0)).toBe("…");
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "cut").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
