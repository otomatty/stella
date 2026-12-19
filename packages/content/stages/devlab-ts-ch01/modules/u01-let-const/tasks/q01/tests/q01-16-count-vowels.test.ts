// このファイルは書き換えないでください
import source from "../src/q01-16-count-vowels.ts?raw";
import { declaration, updatedVariables } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { countVowels, moreVowels } from "../src/q01-16-count-vowels";
test("問16 countVowels", () => {
  expect(countVowels("education")).toBe(5);
  expect(countVowels("rhythm")).toBe(0);
  expect(countVowels("")).toBe(0);
});

test("境界と組み合わせ", () => {
  expect(countVowels("aeiouaeiou")).toBe(10);
});

test("moreVowels の確認", () => {
  expect(moreVowels("air", "sky")).toBe("air");
  expect(moreVowels("sky", "aaa")).toBe("aaa");
  expect(moreVowels("aa", "ee")).toBe("同数");
  expect(moreVowels("", "x")).toBe("同数");
  expectTypeOf(moreVowels).toEqualTypeOf<(a: string, b: string) => string>();
});

test("指定された変数と処理を countVowels で使う", () => {
  const body = declaration(source, "countVowels").body;
  expect(updatedVariables(body).size).toBeGreaterThanOrEqual(1);
});
