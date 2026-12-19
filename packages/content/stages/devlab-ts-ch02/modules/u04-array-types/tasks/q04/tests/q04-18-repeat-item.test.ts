// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { repeatItem, seatLabels } from "../src/q04-18-repeat-item";
test("問18 repeatItem", () => {
  expect(repeatItem("x", 3)).toEqual(["x", "x", "x"]);
  expect(repeatItem("x", 0)).toEqual([]);
  expectTypeOf(repeatItem).parameters.toEqualTypeOf<[string, number]>();
  expectTypeOf(repeatItem).returns.toEqualTypeOf<string[]>();
});

test("seatLabels の確認", () => {
  expect(seatLabels(" b ", 3, {})).toStrictEqual(["B-1", "B-2", "B-3"]);
  expect(seatLabels("a", 2, { start: 0 })).toStrictEqual(["A-0", "A-1"]);
  expect(seatLabels("a", 0, {})).toStrictEqual([]);
  expect(() => seatLabels(" ", 1, {})).toThrow(Error);
  expectTypeOf(seatLabels).toEqualTypeOf<
    (row: string, count: number, options: { start?: number }) => string[]
  >();
});
