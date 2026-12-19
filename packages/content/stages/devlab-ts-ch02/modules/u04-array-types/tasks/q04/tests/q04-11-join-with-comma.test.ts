// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { joinWithComma, guestList } from "../src/q04-11-join-with-comma";
test("問11 joinWithComma", () => {
  expect(joinWithComma(["a", "b", "c"])).toBe("a, b, c");
  expect(joinWithComma([])).toBe("");
  expectTypeOf(joinWithComma).parameters.toEqualTypeOf<[readonly string[]]>();
  expectTypeOf(joinWithComma).returns.toEqualTypeOf<string>();
});

test("guestList の確認", () => {
  expect(
    guestList([
      { name: " 空 ", invited: true },
      { name: "月", invited: false },
      { name: " ", invited: true },
      { name: "星", invited: true },
    ]),
  ).toBe("空, 星");
  expect(guestList([])).toBe("");
  expect(guestList([{ name: "海", invited: false }])).toBe("");
  expectTypeOf(guestList).toEqualTypeOf<
    (users: readonly { name: string; invited: boolean }[]) => string
  >();
});
