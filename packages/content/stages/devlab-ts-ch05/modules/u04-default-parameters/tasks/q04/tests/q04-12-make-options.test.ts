// このファイルは書き換えないでください
import source from "../src/q04-12-make-options.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { makeOptions } from "../src/q04-12-make-options";
test("問12 makeOptions", () => {
  expect(makeOptions()).toEqual({ size: "M", color: "black" });
  expect(makeOptions("L")).toEqual({ size: "L", color: "black" });
  expectTypeOf(makeOptions).parameters.toEqualTypeOf<[string?, string?]>();
  expectTypeOf(makeOptions).returns.toEqualTypeOf<{ size: string; color: string }>();
});

test("境界と組み合わせ", () => {
  expect(makeOptions(undefined, "red")).toStrictEqual({ size: "M", color: "red" });
  expect(makeOptions("", "")).toStrictEqual({ size: "", color: "" });
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "makeOptions").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(2);
});
