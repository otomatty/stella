// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isSerious, type Notice, attention } from "../src/q04-10-is-serious";
test("問10 isSerious", () => {
  expect(isSerious({ type: "info", message: "x" })).toBe(false);
  expect(isSerious({ type: "warning", message: "x", level: 2 })).toBe(false);
  expect(isSerious({ type: "warning", message: "x", level: 3 })).toBe(true);
  expect(isSerious({ type: "error", message: "x", code: 500 })).toBe(true);
  expectTypeOf(isSerious).parameters.toEqualTypeOf<[Notice]>();
  expectTypeOf(isSerious).returns.toEqualTypeOf<boolean>();
});

test("attention の確認", () => {
  expect(
    attention([
      { type: "warning", level: 2, message: "軽" },
      { type: "error", code: 0, message: " 重大 " },
      { type: "warning", level: 3, message: "中" },
    ]),
  ).toStrictEqual(["重大", "中"]);
  expect(attention([{ type: "info", message: "情報" }])).toStrictEqual([]);
  expectTypeOf(attention).toEqualTypeOf<(notices: readonly Notice[]) => string[]>();
});
