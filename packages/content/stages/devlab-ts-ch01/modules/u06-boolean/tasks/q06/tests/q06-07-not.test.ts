// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { not, needsGuardian } from "../src/q06-07-not";
test("問7 not", () => {
  expect(not(true)).toBe(false);
  expect(not(false)).toBe(true);
  expectTypeOf(not).parameters.toEqualTypeOf<[boolean]>();
  expectTypeOf(not).returns.toEqualTypeOf<boolean>();
});

test("2回反転したら元に戻る", () => {
  expect(not(not(true))).toBe(true);
  expect(not(not(false))).toBe(false);
});

test("needsGuardian の確認", () => {
  expect(needsGuardian(17, false)).toBe(true);
  expect(needsGuardian(17, true)).toBe(false);
  expect(needsGuardian(18, false)).toBe(false);
  expect(needsGuardian(18, true)).toBe(false);
  expectTypeOf(needsGuardian).toEqualTypeOf<(age: number, accompanied: boolean) => boolean>();
});
