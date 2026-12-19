// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isStrongPassword } from "../src/q06-14-is-strong-password";
test("問14 isStrongPassword", () => {
  expect(isStrongPassword("Agora2026")).toBe(true);
  expect(isStrongPassword("agora2026")).toBe(false);
  expect(isStrongPassword("Agora")).toBe(false);
  expect(isStrongPassword("AgoraAgora")).toBe(false);
  expectTypeOf(isStrongPassword).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(isStrongPassword).returns.toEqualTypeOf<boolean>();
});

test("境界と組み合わせ", () => {
  expect(isStrongPassword("A1")).toBe(false);
  expect(isStrongPassword("abcde1Z")).toBe(false);
  expect(isStrongPassword("abcdef1Z")).toBe(true);
  expect(isStrongPassword("abcdef12")).toBe(false);
  expect(isStrongPassword("abcdefgZ")).toBe(false);
});
