// このファイルは書き換えないでください
import source from "../src/q03-01-greet-with-title.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { greetWithTitle } from "../src/q03-01-greet-with-title";
test("問1 greetWithTitle", () => {
  expect(greetWithTitle("山田", "部長")).toBe("山田部長");
  expect(greetWithTitle("山田")).toBe("山田さん");
  expectTypeOf(greetWithTitle).parameters.toEqualTypeOf<[string, string?]>();
  expectTypeOf(greetWithTitle).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(greetWithTitle("山田", "")).toBe("山田");
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "greetWithTitle").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
