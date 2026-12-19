// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { openDoor, type Door } from "../src/q08-02-open-door";
test("問2 openDoor", () => {
  expect(openDoor({ state: "closed" })).toEqual({ state: "open" });
  expect(openDoor({ state: "locked", key: "A" })).toEqual({ state: "locked", key: "A" });
  expect(openDoor({ state: "open" })).toEqual({ state: "open" });
  expectTypeOf(openDoor).parameters.toEqualTypeOf<[Door]>();
  expectTypeOf(openDoor).returns.toEqualTypeOf<Door>();
});

test("状態を変更する場合と元のオブジェクトを返す場合", () => {
  const before = Object.freeze({ state: "closed" });
  const unchanged = Object.freeze({ state: "locked", key: "B" });
  expect(openDoor(unchanged)).toBe(unchanged);
  expect(openDoor(before)).toStrictEqual({ state: "open" });
});
