// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { countFilled, canSubmit } from "../src/q02-11-count-filled";
test("問11 countFilled", () => {
  expect(countFilled({ a: "x", c: "z" })).toBe(2);
  expect(countFilled({})).toBe(0);
  expect(countFilled({ a: "", b: "", c: "" })).toBe(3);
  expectTypeOf(countFilled).parameters.toEqualTypeOf<[{ a?: string; b?: string; c?: string }]>();
  expectTypeOf(countFilled).returns.toEqualTypeOf<number>();
});

test("空文字でも指定されたものは数える", () => {
  expect(countFilled(Object.freeze({ a: "", b: "", c: "" }))).toBe(3);
  expect(countFilled({ c: "" })).toBe(1);
  expect(countFilled({})).toBe(0);
});

test("canSubmit の確認", () => {
  expect(canSubmit({ a: "", c: "x" }, true)).toBe(true);
  expect(canSubmit({ b: "B", c: "C" }, true)).toBe(false);
  expect(canSubmit({ a: "A" }, true)).toBe(false);
  expect(canSubmit({ a: "A", b: "B" }, false)).toBe(false);
  expectTypeOf(canSubmit).toEqualTypeOf<
    (form: { a?: string; b?: string; c?: string }, allowed: boolean) => boolean
  >();
});
