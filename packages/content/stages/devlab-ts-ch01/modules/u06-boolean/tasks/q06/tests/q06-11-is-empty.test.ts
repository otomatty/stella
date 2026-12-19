// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isEmpty, hasBothNames } from "../src/q06-11-is-empty";
test("問11 isEmpty", () => {
  expect(isEmpty("")).toBe(true);
  expect(isEmpty(" ")).toBe(false);
  expectTypeOf(isEmpty).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(isEmpty).returns.toEqualTypeOf<boolean>();
});

test("hasBothNames の確認", () => {
  expect(hasBothNames(" 花 ", "子")).toBe(true);
  expect(hasBothNames(" ", "子")).toBe(false);
  expect(hasBothNames("花", "")).toBe(false);
  expectTypeOf(hasBothNames).toEqualTypeOf<(first: string, last: string) => boolean>();
});
