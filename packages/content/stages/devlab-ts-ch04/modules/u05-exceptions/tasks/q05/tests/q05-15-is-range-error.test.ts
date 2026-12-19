// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isRangeError, errorKind, firstKnownError } from "../src/q05-15-is-range-error";
test("問15 isRangeError", () => {
  expect(isRangeError(new RangeError("x"))).toBe(true);
  expect(isRangeError(new Error("x"))).toBe(false);
  expect(isRangeError("x")).toBe(false);
  expectTypeOf(isRangeError).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(isRangeError).returns.toEqualTypeOf<boolean>();
});

test("errorKind の確認", () => {
  expect(errorKind(new RangeError())).toBe("範囲");
  expect(errorKind(new TypeError())).toBe("型");
  expect(errorKind(new SyntaxError())).toBe("構文");
  expect(errorKind({ name: "RangeError" })).toBe("その他");
  expectTypeOf(errorKind).toEqualTypeOf<(error: unknown) => "範囲" | "型" | "構文" | "その他">();
});

test("firstKnownError の確認", () => {
  expect(firstKnownError([new Error(), 1, new TypeError(), new SyntaxError()])).toStrictEqual({
    index: 2,
    kind: "型",
  });
  expect(firstKnownError([new RangeError()])).toStrictEqual({ index: 0, kind: "範囲" });
  expect(firstKnownError([{ name: "TypeError" }])).toBe(null);
  expect(firstKnownError([])).toBe(null);
  expectTypeOf(firstKnownError).toEqualTypeOf<
    (errors: readonly unknown[]) => { index: number; kind: "範囲" | "型" | "構文" } | null
  >();
});
