// このファイルは書き換えないでください
import source from "../src/q06-13-query-text.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { queryText, queryPage } from "../src/q06-13-query-text";
test("問13 queryText", () => {
  expect(queryText({ q: "ts" })).toBe("q=ts&limit=10");
  expect(queryText({ q: "ts", limit: 3 })).toBe("q=ts&limit=3");
  expectTypeOf(queryText).parameters.toEqualTypeOf<[{ q: string; limit?: number }]>();
  expectTypeOf(queryText).returns.toEqualTypeOf<string>();
});

test("queryPage の確認", () => {
  expect(queryPage({ q: " a b ", page: 2, limit: 5 })).toBe("q=a%20b&limit=5&offset=5");
  expect(queryPage({ q: "A&B" })).toBe("q=A%26B&limit=10&offset=0");

  expectTypeOf(queryPage).toEqualTypeOf<
    (input: { q: string; page?: number; limit?: number }) => string
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "queryText").params.filter((p) => p.type === "ObjectPattern").length,
  ).toBeGreaterThanOrEqual(1);
});
