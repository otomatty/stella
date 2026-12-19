// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { both, canAttend } from "../src/q06-08-both";
test("問8 both", () => {
  expect(both(true, true)).toBe(true);
  expect(both(true, false)).toBe(false);
  expectTypeOf(both).parameters.toEqualTypeOf<[boolean, boolean]>();
  expectTypeOf(both).returns.toEqualTypeOf<boolean>();
});

test("canAttend の確認", () => {
  expect(canAttend(13, true)).toBe(true);
  expect(canAttend(19, true)).toBe(true);
  expect(canAttend(12, true)).toBe(false);
  expect(canAttend(20, true)).toBe(false);
  expect(canAttend(18, false)).toBe(false);
  expectTypeOf(canAttend).toEqualTypeOf<(age: number, consent: boolean) => boolean>();
});
