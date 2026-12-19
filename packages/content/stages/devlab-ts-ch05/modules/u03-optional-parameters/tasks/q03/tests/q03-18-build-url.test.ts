// このファイルは書き換えないでください
import source from "../src/q03-18-build-url.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { buildUrl, searchPath } from "../src/q03-18-build-url";
test("問18 buildUrl", () => {
  expect(buildUrl("/search", "q=ts")).toBe("/search?q=ts");
  expect(buildUrl("/home")).toBe("/home");
  expectTypeOf(buildUrl).parameters.toEqualTypeOf<[string, string?]>();
  expectTypeOf(buildUrl).returns.toEqualTypeOf<string>();
});

test("searchPath の確認", () => {
  expect(searchPath("/p", " A B ", 0)).toBe("/p?q=A%20B&page=0");
  expect(searchPath("/p", undefined, 3)).toBe("/p?page=3");
  expect(searchPath("/p", "  ")).toBe("/p");
  expect(searchPath("/p")).toBe("/p");
  expectTypeOf(searchPath).toEqualTypeOf<(path: string, word?: string, page?: number) => string>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "buildUrl").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
