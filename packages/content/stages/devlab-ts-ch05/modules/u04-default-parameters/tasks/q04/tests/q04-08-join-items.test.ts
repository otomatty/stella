// このファイルは書き換えないでください
import source from "../src/q04-08-join-items.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { joinItems } from "../src/q04-08-join-items";
test("問8 joinItems", () => {
  expect(joinItems(["a", "b"])).toBe("a, b");
  expect(joinItems(["a", "b"], "/")).toBe("a/b");
  expectTypeOf(joinItems).parameters.toEqualTypeOf<[readonly string[], string?]>();
  expectTypeOf(joinItems).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(joinItems(["a", "b"], "")).toBe("ab");
  expect(joinItems([])).toBe("");
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "joinItems").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(1);
});
