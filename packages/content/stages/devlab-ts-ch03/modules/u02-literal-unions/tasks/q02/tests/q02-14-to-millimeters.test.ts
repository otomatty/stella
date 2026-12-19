// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { toMillimeters, type Unit, totalMm } from "../src/q02-14-to-millimeters";
test("問14 toMillimeters", () => {
  expectTypeOf<Unit>().toEqualTypeOf<"mm" | "cm" | "m">();
  expect(toMillimeters(1.5, "m")).toBe(1500);
  expect(toMillimeters(3, "cm")).toBe(30);
  expect(toMillimeters(7, "mm")).toBe(7);
  expectTypeOf(toMillimeters).parameters.toEqualTypeOf<[number, Unit]>();
  expectTypeOf(toMillimeters).returns.toEqualTypeOf<number>();
});

test("totalMm の確認", () => {
  expect(
    totalMm([
      { value: 0.5, unit: "m" },
      { value: 1.25, unit: "cm" },
      { value: 4, unit: "mm" },
    ]),
  ).toBe(517);
  expect(
    totalMm([
      { value: 0.4, unit: "mm" },
      { value: 0.4, unit: "mm" },
    ]),
  ).toBe(1);
  expect(totalMm([])).toBe(0);
  expectTypeOf(totalMm).toEqualTypeOf<
    (lengths: readonly { value: number; unit: Unit }[]) => number
  >();
});
