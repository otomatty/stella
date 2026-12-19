// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { lockDoor, type Door } from "../src/q08-03-lock-door";
test("問3 lockDoor", () => {
  expect(lockDoor({ state: "closed" }, "A")).toEqual({ state: "locked", key: "A" });
  expect(lockDoor({ state: "open" }, "A")).toEqual({ state: "open" });
  expectTypeOf(lockDoor).parameters.toEqualTypeOf<[Door, string]>();
  expectTypeOf(lockDoor).returns.toEqualTypeOf<Door>();
});

test("状態を変更する場合と元のオブジェクトを返す場合", () => {
  const before = Object.freeze({ state: "closed" });
  const unchanged = Object.freeze({ state: "locked", key: "元" });
  expect(lockDoor(unchanged, "新")).toBe(unchanged);
  expect(lockDoor(before, "新")).toStrictEqual({ state: "locked", key: "新" });
});
