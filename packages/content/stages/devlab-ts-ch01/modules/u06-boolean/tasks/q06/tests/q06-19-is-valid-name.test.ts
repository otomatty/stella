// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isValidName, canRegister } from "../src/q06-19-is-valid-name";
test("問19 isValidName", () => {
  expect(isValidName("山田", 10)).toBe(true);
  expect(isValidName("", 10)).toBe(false);
  expect(isValidName("abcdefghijk", 10)).toBe(false);
  expectTypeOf(isValidName).parameters.toEqualTypeOf<[string, number]>();
  expectTypeOf(isValidName).returns.toEqualTypeOf<boolean>();
});

test("canRegister の確認", () => {
  expect(canRegister(" Ab1 ", "root", 3)).toBe(true);
  expect(canRegister("1ab", "root", 3)).toBe(false);
  expect(canRegister(" Admin ", "admin", 5)).toBe(false);
  expect(canRegister(" ", "root", 4)).toBe(false);
  expect(canRegister("Abc", "root", 2)).toBe(false);
  expectTypeOf(canRegister).toEqualTypeOf<
    (name: string, reserved: string, max: number) => boolean
  >();
});
