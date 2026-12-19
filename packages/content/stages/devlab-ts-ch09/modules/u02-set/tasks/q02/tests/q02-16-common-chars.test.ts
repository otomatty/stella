// このファイルは書き換えないでください
import source from "../src/q02-16-common-chars.ts?raw";
import { invoked } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { commonChars, sharedCounts } from "../src/q02-16-common-chars";
test("問16 commonChars", () => {
  expect(commonChars("banana", "cabin")).toBe("ban");
  expect(commonChars("abc", "xyz")).toBe("");
  expectTypeOf(commonChars).parameters.toEqualTypeOf<[string, string]>();
  expectTypeOf(commonChars).returns.toEqualTypeOf<string>();
});

test("sharedCounts の確認", () => {
  expectTypeOf(sharedCounts).toEqualTypeOf<(a: string, b: string) => Map<string, number>>();
  expect([...sharedCounts("aba🌸b", "🌸baa")]).toStrictEqual([
    ["a", 4],
    ["b", 3],
    ["🌸", 2],
  ]);
  expect(sharedCounts("ab", "c").size).toBe(0);
  expect(commonChars("🌸a🌸", "a🌸")).toBe("🌸a");
});

test("Set を使った重複・所属の確認", () => {
  expect(invoked(source, "commonChars", "has")).toBe(true);
});
