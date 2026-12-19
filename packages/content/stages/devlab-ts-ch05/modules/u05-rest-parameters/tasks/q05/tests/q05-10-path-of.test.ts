// このファイルは書き換えないでください
import source from "../src/q05-10-path-of.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { pathOf, assetPath } from "../src/q05-10-path-of";
test("問10 pathOf", () => {
  expect(pathOf("users", "", "42")).toBe("users/42");
  expect(pathOf()).toBe("");
  expectTypeOf(pathOf).parameters.toEqualTypeOf<string[]>();
  expectTypeOf(pathOf).returns.toEqualTypeOf<string>();
});

test("assetPath の確認", () => {
  expect(assetPath(" app ", " ", "file")).toBe("/app/file");
  expect(assetPath("src")).toBe("/src");
  expect(assetPath(" ", "")).toBe("/");
  expectTypeOf(assetPath).toEqualTypeOf<(root: string, ...parts: string[]) => string>();
});

test("引数の書き方を確かめる", () => {
  expect(declaration(source, "pathOf").params.some((p) => p.type === "RestElement")).toBe(true);
});
