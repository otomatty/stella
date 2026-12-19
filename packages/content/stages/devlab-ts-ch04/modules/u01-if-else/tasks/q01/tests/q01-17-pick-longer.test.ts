// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { pickLonger, preferredLabel } from "../src/q01-17-pick-longer";
test("問17 pickLonger", () => {
  expect(pickLonger("abc", "de")).toBe("abc");
  expect(pickLonger("a", "de")).toBe("de");
  expect(pickLonger("ab", "cd")).toBe("ab");
  expectTypeOf(pickLonger).parameters.toEqualTypeOf<[string, string]>();
  expectTypeOf(pickLonger).returns.toEqualTypeOf<string>();
});

test("preferredLabel の確認", () => {
  expect(preferredLabel(" a ", "beta", 2)).toBe("be…");
  expect(preferredLabel("ab", "cd", 2)).toBe("ab");
  expect(preferredLabel(null, " ", 2)).toBe("なし");
  expect(preferredLabel("abc", null, 3)).toBe("abc");
  expectTypeOf(preferredLabel).toEqualTypeOf<
    (a: string | null, b: string | null, width: number) => string
  >();
});
