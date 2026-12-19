// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { firstText, textOrDefault } from "../src/q06-11-first-text";
test("問11 firstText", () => {
  expect(firstText([1, "a", "b"])).toBe("a");
  expect(firstText([1, 2])).toBeUndefined();
  expectTypeOf(firstText).parameters.toEqualTypeOf<[readonly unknown[]]>();
  expectTypeOf(firstText).returns.toEqualTypeOf<string | undefined>();
});

test("境界と組み合わせ", () => {
  expect(firstText([0, false, "", "a"])).toBe("");
  expect(firstText([null, 1])).toBeUndefined();
});

test("textOrDefault の確認", () => {
  expect(textOrDefault([true, 0, " A ", "B"], "-")).toBe("A");
  expect(textOrDefault([1, " ", "次"], "なし")).toBe("なし");
  expect(textOrDefault([false, null], "-")).toBe("-");
  expect(textOrDefault([], "")).toBe("");
  expectTypeOf(textOrDefault).toEqualTypeOf<
    (values: readonly unknown[], fallback: string) => string
  >();
});
