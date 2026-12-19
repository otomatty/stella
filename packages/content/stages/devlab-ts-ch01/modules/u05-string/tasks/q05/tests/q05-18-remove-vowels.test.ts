// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { removeVowels, shortCode } from "../src/q05-18-remove-vowels";
test("問18 removeVowels", () => {
  expect(removeVowels("typescript")).toBe("typscrpt");
  expect(removeVowels("aeiou")).toBe("");
  expectTypeOf(removeVowels).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(removeVowels).returns.toEqualTypeOf<string>();
});

test("shortCode の確認", () => {
  expect(shortCode(" Orange ")).toBe("RNG");
  expect(shortCode("aEiOu")).toBe("---");
  expect(shortCode("Telescope")).toBe("TLS");
  expect(shortCode("Air")).toBe("R");
  expectTypeOf(shortCode).toEqualTypeOf<(word: string) => string>();
});
