// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { entryText, orderList } from "../src/q06-17-entry-text";
test("問17 entryText", () => {
  expect(entryText(["りんご", 3])).toBe("りんご × 3");
  expectTypeOf(entryText).parameters.toEqualTypeOf<[[string, number]]>();
  expectTypeOf(entryText).returns.toEqualTypeOf<string>();
});

test("orderList の確認", () => {
  expect(
    orderList([
      [" 茶 ", 2],
      [" ", 3],
      ["米", 0],
      ["豆", 1],
    ]),
  ).toBe("茶 × 2、豆 × 1");
  expect(orderList([])).toBe("");
  expect(orderList([["菓子", -1]])).toBe("");
  expectTypeOf(orderList).toEqualTypeOf<(entries: readonly [string, number][]) => string>();
});
