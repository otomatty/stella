// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { toBool, flag } from "../src/q06-15-to-bool";
test("問15 toBool", () => {
  expect(toBool(true)).toBe(true);
  expect(toBool("true")).toBe(true);
  expect(toBool("yes")).toBe(false);
  expect(toBool(1)).toBe(false);
  expectTypeOf(toBool).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(toBool).returns.toEqualTypeOf<boolean>();
});

test("flag の確認", () => {
  expect(flag({ enabled: false }, true)).toBe(false);
  expect(flag({ enabled: "true" }, false)).toBe(true);
  expect(flag(null, true)).toBe(true);
  expect(flag({ enabled: null }, true)).toBe(false);
  expectTypeOf(flag).toEqualTypeOf<(record: unknown, fallback: boolean) => boolean>();
});
