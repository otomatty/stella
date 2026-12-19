// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { doNothing, recordIfNew } from "../src/q02-14-do-nothing";
test("問14 doNothing", () => {
  expect(() => {
    doNothing();
  }).not.toThrow();
  expectTypeOf(doNothing).parameters.toEqualTypeOf<[]>();
  expectTypeOf(doNothing).returns.toBeVoid();
});

test("recordIfNew の確認", () => {
  expect(recordIfNew([], " ")).toBe(false);
  expectTypeOf(recordIfNew).toEqualTypeOf<(log: string[], text: string) => boolean>();
  const log = ["x"];
  expect(recordIfNew(log, " x ")).toBe(false);
  expect(recordIfNew(log, " a ")).toBe(true);
  expect(recordIfNew(log, "x")).toBe(true);
  expect(log).toStrictEqual(["x", "a", "x"]);
});
