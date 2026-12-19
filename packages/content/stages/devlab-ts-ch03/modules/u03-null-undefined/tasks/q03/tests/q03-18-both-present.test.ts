// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { bothPresent, contactStatus } from "../src/q03-18-both-present";
test("問18 bothPresent", () => {
  expect(bothPresent("a", "b")).toBe(true);
  expect(bothPresent("a", null)).toBe(false);
  expectTypeOf(bothPresent).parameters.toEqualTypeOf<[string | null, string | null]>();
  expectTypeOf(bothPresent).returns.toEqualTypeOf<boolean>();
});

test("contactStatus の確認", () => {
  expect(
    contactStatus([
      [null, null],
      ["a", null],
      ["", ""],
      [null, "03"],
    ]),
  ).toStrictEqual(["なし", "片方", "両方", "片方"]);
  expect(contactStatus([])).toStrictEqual([]);
  expect(contactStatus([["a", "b"]])).toStrictEqual(["両方"]);
  expectTypeOf(contactStatus).toEqualTypeOf<
    (rows: readonly [string | null, string | null][]) => ("両方" | "片方" | "なし")[]
  >();
});
