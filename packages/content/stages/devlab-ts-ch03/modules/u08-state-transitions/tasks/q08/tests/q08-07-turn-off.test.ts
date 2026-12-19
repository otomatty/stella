// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { turnOff, type Light } from "../src/q08-07-turn-off";
test("問7 turnOff", () => {
  expect(turnOff({ state: "on", brightness: 40 })).toEqual({ state: "off" });
  expect(turnOff({ state: "off" })).toEqual({ state: "off" });
  expectTypeOf(turnOff).parameters.toEqualTypeOf<[Light]>();
  expectTypeOf(turnOff).returns.toEqualTypeOf<Light>();
});

test("状態を変更する場合と元のオブジェクトを返す場合", () => {
  const before = Object.freeze({ state: "on", brightness: 0 });
  const unchanged = Object.freeze({ state: "off" });
  expect(turnOff(unchanged)).toBe(unchanged);
  expect(turnOff(before)).toStrictEqual({ state: "off" });
});
