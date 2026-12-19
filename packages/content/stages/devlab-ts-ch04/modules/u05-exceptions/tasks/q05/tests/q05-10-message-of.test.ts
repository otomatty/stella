// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { messageOf, errorLines } from "../src/q05-10-message-of";
test("問10 messageOf", () => {
  expect(messageOf(new Error("失敗"))).toBe("失敗");
  expect(messageOf("文字列")).toBe("文字列");
  expect(messageOf(404)).toBe("404");
  expectTypeOf(messageOf).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(messageOf).returns.toEqualTypeOf<string>();
});

test("Error と同じ名前のプロパティを持つ別物を区別する", () => {
  expect(messageOf(new TypeError("型"))).toBe("型");
  expect(messageOf({ message: "型" })).toBe("[object Object]");
  expect(messageOf(null)).toBe("null");
  expect(messageOf(undefined)).toBe("undefined");
});

test("errorLines の確認", () => {
  expect(errorLines([new Error("停止"), "", 0])).toStrictEqual(["1 停止", "3 0"]);
  expect(errorLines([null, new Error("")])).toStrictEqual(["1 null"]);
  expect(errorLines([])).toStrictEqual([]);
  expectTypeOf(errorLines).toEqualTypeOf<(errors: readonly unknown[]) => string[]>();
});
