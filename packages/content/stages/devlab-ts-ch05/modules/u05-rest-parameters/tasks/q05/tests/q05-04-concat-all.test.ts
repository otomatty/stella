// このファイルは書き換えないでください
import source from "../src/q05-04-concat-all.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { concatAll } from "../src/q05-04-concat-all";
test("問4 concatAll", () => {
  expect(concatAll("a", "b", "c")).toBe("abc");
  expect(concatAll()).toBe("");
  expectTypeOf(concatAll).parameters.toEqualTypeOf<string[]>();
  expectTypeOf(concatAll).returns.toEqualTypeOf<string>();
});

test("引数の書き方を確かめる", () => {
  expect(declaration(source, "concatAll").params.some((p) => p.type === "RestElement")).toBe(true);
});
