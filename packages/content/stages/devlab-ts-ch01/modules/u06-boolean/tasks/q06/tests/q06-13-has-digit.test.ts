// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { hasDigit, canUseCode } from "../src/q06-13-has-digit";
test("問13 hasDigit", () => {
  expect(hasDigit("abc1")).toBe(true);
  expect(hasDigit("abc")).toBe(false);
  expectTypeOf(hasDigit).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(hasDigit).returns.toEqualTypeOf<boolean>();
});

test("境界と組み合わせ", () => {
  expect(hasDigit("a0")).toBe(true);
  expect(hasDigit("三")).toBe(false);
});

test("canUseCode の確認", () => {
  expect(canUseCode(" G0a ")).toBe(true);
  expect(canUseCode("g a1")).toBe(false);
  expect(canUseCode("ggg")).toBe(false);
  expect(canUseCode("1g")).toBe(false);
  expectTypeOf(canUseCode).toEqualTypeOf<(text: string) => boolean>();
});
