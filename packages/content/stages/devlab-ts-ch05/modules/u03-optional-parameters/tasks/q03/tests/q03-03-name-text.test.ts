// このファイルは書き換えないでください
import source from "../src/q03-03-name-text.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { nameText } from "../src/q03-03-name-text";
test("問3 nameText", () => {
  expect(nameText("山田", "太郎")).toBe("山田 太郎");
  expect(nameText("山田")).toBe("山田");
  expectTypeOf(nameText).parameters.toEqualTypeOf<[string, string?]>();
  expectTypeOf(nameText).returns.toEqualTypeOf<string>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "nameText").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
