// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isText, isEmailLike, addresses } from "../src/q09-18-is-email-like";
test("問18 文字列と記号の有無を区別する", () => {
  expectTypeOf(isText).guards.toEqualTypeOf<string>();
  expectTypeOf(isText).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(isEmailLike).toEqualTypeOf<(value: unknown) => boolean>();
  expect(isText("")).toBe(true);
  expect(isText({})).toBe(false);
  expect(isEmailLike("a@example.com")).toBe(true);
  expect(isEmailLike("@")).toBe(true);
  expect(isEmailLike("example.com")).toBe(false);
  expect(isEmailLike(1)).toBe(false);
  const kind = (value: string | number) => {
    if (isEmailLike(value)) {
      return "候補";
    }
    expectTypeOf(value).toEqualTypeOf<string | number>();
    return typeof value;
  };
  expect(kind("x")).toBe("string");
  expect(kind(2)).toBe("number");
});
test("条件を適用した後に重複を取り除く", () => {
  expectTypeOf(addresses).toEqualTypeOf<(values: readonly unknown[]) => string[]>();
  expect(addresses(Object.freeze([" a@b ", 1, "a@b", "abc", "x@y"]))).toStrictEqual(["a@b", "x@y"]);
  expect(addresses([null, false, ""])).toStrictEqual([]);
});
