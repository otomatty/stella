// このファイルは書き換えないでください
import source from "../src/q02-05-unique-chars.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { uniqueChars } from "../src/q02-05-unique-chars";
test("問5 uniqueChars", () => {
  expect(uniqueChars("banana")).toBe("ban");
  expect(uniqueChars("")).toBe("");
  expectTypeOf(uniqueChars).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(uniqueChars).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(uniqueChars("🌸a🌸🌼")).toBe("🌸a🌼");
});

test("Set を使った重複・所属の確認", () => {
  expect(
    nodes(declaration(source, "uniqueChars").body, "NewExpression").some((x) =>
      nodes(x.callee, "Identifier").some((i) => i.name === "Set"),
    ),
  ).toBe(true);
});
