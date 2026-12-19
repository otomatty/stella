// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { nullToUndefined, preferredEmail } from "../src/q03-16-null-to-undefined";
test("問16 nullToUndefined", () => {
  expect(nullToUndefined(null)).toBeUndefined();
  expect(nullToUndefined("a")).toBe("a");
  expectTypeOf(nullToUndefined).parameters.toEqualTypeOf<[string | null]>();
  expectTypeOf(nullToUndefined).returns.toEqualTypeOf<string | undefined>();
});

test("preferredEmail の確認", () => {
  expect(preferredEmail({ primary: null, backup: " x " })).toBe("x");
  expect(preferredEmail({ primary: "", backup: "z" })).toBe("");
  expect(preferredEmail({ primary: null })).toBeUndefined();
  expect(preferredEmail({ primary: " a ", backup: "z" })).toBe("a");
  expectTypeOf(preferredEmail).toEqualTypeOf<
    (record: { primary: string | null; backup?: string }) => string | undefined
  >();
});
