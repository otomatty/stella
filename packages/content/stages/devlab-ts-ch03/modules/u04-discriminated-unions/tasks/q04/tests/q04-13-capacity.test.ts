// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { capacity, type Vehicle, seatsLeft } from "../src/q04-13-capacity";
test("問13 capacity", () => {
  expectTypeOf<Vehicle>().toEqualTypeOf<{ type: "car"; seats: number } | { type: "bike" }>();
  expect(capacity({ type: "car", seats: 5 })).toBe(5);
  expect(capacity({ type: "bike" })).toBe(1);
  expectTypeOf(capacity).parameters.toEqualTypeOf<[Vehicle]>();
  expectTypeOf(capacity).returns.toEqualTypeOf<number>();
});

test("seatsLeft の確認", () => {
  expect(seatsLeft([{ type: "bike" }, { type: "car", seats: 4 }], 5)).toBe(0);
  expect(seatsLeft([{ type: "bike" }], 2)).toBe("不足");
  expect(seatsLeft([{ type: "car", seats: 3 }], 2)).toBe(1);
  expectTypeOf(seatsLeft).toEqualTypeOf<
    (vehicles: readonly Vehicle[], passengers: number) => number | "不足"
  >();
});
