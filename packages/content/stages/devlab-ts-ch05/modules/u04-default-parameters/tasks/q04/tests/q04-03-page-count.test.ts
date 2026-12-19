// このファイルは書き換えないでください
import source from "../src/q04-03-page-count.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { pageCount } from "../src/q04-03-page-count";
test("問3 pageCount", () => {
  expect(pageCount(25)).toBe(3);
  expect(pageCount(25, 5)).toBe(5);
  expect(pageCount(0)).toBe(0);
  expectTypeOf(pageCount).parameters.toEqualTypeOf<[number, number?]>();
  expectTypeOf(pageCount).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(() => pageCount(4, 0)).toThrow(Error);
  expect(() => pageCount(4, 1.5)).toThrow(Error);
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "pageCount").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(1);
});
