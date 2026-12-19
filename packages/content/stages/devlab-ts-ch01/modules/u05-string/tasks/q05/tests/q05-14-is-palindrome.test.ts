// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isPalindrome, isPhrasePalindrome } from "../src/q05-14-is-palindrome";
test("問14 isPalindrome", () => {
  expect(isPalindrome("level")).toBe(true);
  expect(isPalindrome("しんぶんし")).toBe(true);
  expect(isPalindrome("agora")).toBe(false);
  expectTypeOf(isPalindrome).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(isPalindrome).returns.toEqualTypeOf<boolean>();
});

test("境界と組み合わせ", () => {
  expect(isPalindrome("abba")).toBe(true);
  expect(isPalindrome("abca")).toBe(false);
  expect(isPalindrome("あ🍎あ")).toBe(true);
});

test("isPhrasePalindrome の確認", () => {
  expect(isPhrasePalindrome(" Never odd or even ")).toBe(true);
  expect(isPhrasePalindrome("AB A")).toBe(true);
  expect(isPhrasePalindrome("  ")).toBe(false);
  expect(isPhrasePalindrome("A B")).toBe(false);
  expectTypeOf(isPhrasePalindrome).toEqualTypeOf<(text: string) => boolean>();
});
