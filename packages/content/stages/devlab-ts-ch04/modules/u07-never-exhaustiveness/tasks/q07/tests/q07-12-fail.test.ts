// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { fail, requiredString } from "../src/q07-12-fail";
test("問12 fail", () => {
  expect(() => fail("だめ")).toThrow("だめ");
  expectTypeOf(fail).parameters.toEqualTypeOf<[string]>();
  expectTypeOf<[ReturnType<typeof fail>]>().toEqualTypeOf<[never]>();
});

test("requiredString の確認", () => {
  expect(requiredString(" abc ")).toBe("abc");
  expect(() => requiredString(false)).toThrow("型");
  expect(() => requiredString(" ")).toThrow("空");
  expectTypeOf(requiredString).toEqualTypeOf<(value: unknown) => string>();
});
