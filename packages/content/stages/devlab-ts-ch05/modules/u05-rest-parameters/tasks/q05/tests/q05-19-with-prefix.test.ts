// このファイルは書き換えないでください
import source from "../src/q05-19-with-prefix.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { withPrefix, writeLabels } from "../src/q05-19-with-prefix";
test("問19 withPrefix", () => {
  expect(withPrefix("#", "a", "b")).toEqual(["#a", "#b"]);
  expect(withPrefix("#")).toEqual([]);
  expectTypeOf(withPrefix).parameters.toEqualTypeOf<[string, ...string[]]>();
  expectTypeOf(withPrefix).returns.toEqualTypeOf<string[]>();
});

test("writeLabels の確認", () => {
  expect(writeLabels("# ", 2, "", " a ", "b", "c")).toBe("# a\n# b");
  expect(writeLabels("-", 0, "a")).toBe("");
  expect(writeLabels("x", 2)).toBe("");
  expectTypeOf(writeLabels).toEqualTypeOf<
    (prefix: string, max: number, ...words: string[]) => string
  >();
});

test("引数の書き方を確かめる", () => {
  expect(declaration(source, "withPrefix").params.some((p) => p.type === "RestElement")).toBe(true);
});
