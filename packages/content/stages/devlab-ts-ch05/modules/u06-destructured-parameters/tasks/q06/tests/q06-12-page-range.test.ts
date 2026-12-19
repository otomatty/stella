// このファイルは書き換えないでください
import source from "../src/q06-12-page-range.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { pageRange, pageItems } from "../src/q06-12-page-range";
test("問12 pageRange", () => {
  expect(pageRange({ page: 3 })).toEqual({ offset: 20, limit: 10 });
  expect(pageRange({})).toEqual({ offset: 0, limit: 10 });
  expect(pageRange({ page: 2, perPage: 5 })).toEqual({ offset: 5, limit: 5 });
  expectTypeOf(pageRange).parameters.toEqualTypeOf<[{ page?: number; perPage?: number }]>();
  expectTypeOf(pageRange).returns.toEqualTypeOf<{ offset: number; limit: number }>();
});

test("pageItems の確認", () => {
  expect(pageItems({ items: ["a", "b", "c"], page: 2, perPage: 2 })).toStrictEqual(["c"]);
  expect(pageItems({ items: Object.freeze(["a", "b"]) })).toStrictEqual(["a", "b"]);
  expect(() => pageItems({ items: [], perPage: 0 })).toThrow(Error);
  expect(() => pageItems({ items: [], page: 1.5 })).toThrow(Error);

  expectTypeOf(pageItems).toEqualTypeOf<
    (input: { items: readonly string[]; page?: number; perPage?: number }) => string[]
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "pageRange").params.filter((p) => p.type === "ObjectPattern").length,
  ).toBeGreaterThanOrEqual(1);
});
