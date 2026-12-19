// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { charAtOrEmpty, maskedId } from "../src/q05-19-char-at-or-empty";
test("問19 charAtOrEmpty", () => {
  expect(charAtOrEmpty("abc", 1)).toBe("b");
  expect(charAtOrEmpty("abc", 5)).toBe("");
  expectTypeOf(charAtOrEmpty).parameters.toEqualTypeOf<[string, number]>();
  expectTypeOf(charAtOrEmpty).returns.toEqualTypeOf<string>();
});

test("maskedId の確認", () => {
  expect(maskedId("  Abcd9  ")).toBe("A***9");
  expect(maskedId("abc")).toBe("a*c");
  expect(maskedId(" 12")).toBe("短すぎます");
  expect(maskedId("")).toBe("短すぎます");
  expectTypeOf(maskedId).toEqualTypeOf<(text: string) => string>();
});
