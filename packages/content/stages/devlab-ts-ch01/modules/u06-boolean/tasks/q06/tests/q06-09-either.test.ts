// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { either, isClosed } from "../src/q06-09-either";
test("問9 either", () => {
  expect(either(false, true)).toBe(true);
  expect(either(false, false)).toBe(false);
  expectTypeOf(either).parameters.toEqualTypeOf<[boolean, boolean]>();
  expectTypeOf(either).returns.toEqualTypeOf<boolean>();
});

test("isClosed の確認", () => {
  expect(isClosed(6, false, false)).toBe(true);
  expect(isClosed(1, true, false)).toBe(true);
  expect(isClosed(0, true, true)).toBe(false);
  expect(isClosed(5, false, false)).toBe(false);
  expectTypeOf(isClosed).toEqualTypeOf<
    (day: number, holiday: boolean, special: boolean) => boolean
  >();
});
