// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isBlank, canRename } from "../src/q06-12-is-blank";
test("問12 isBlank", () => {
  expect(isBlank("   ")).toBe(true);
  expect(isBlank("")).toBe(true);
  expect(isBlank(" a ")).toBe(false);
  expectTypeOf(isBlank).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(isBlank).returns.toEqualTypeOf<boolean>();
});

test("canRename の確認", () => {
  expect(canRename("Ada", " Bob ")).toBe(true);
  expect(canRename(" Ada ", "ADA")).toBe(false);
  expect(canRename("x", "   ")).toBe(false);
  expectTypeOf(canRename).toEqualTypeOf<(oldName: string, newName: string) => boolean>();
});
