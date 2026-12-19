// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isBool } from "../src/q09-03-is-bool";
test("問3 isBool", () => {
  expect(isBool(false)).toBe(true);
  expect(isBool(0)).toBe(false);
  expectTypeOf(isBool).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(isBool).guards.toEqualTypeOf<boolean>();
});

test("false を含む真偽値の配列に絞り込める", () => {
  const inputs: unknown[] = [false, "false", 0, true, undefined];
  const flags = inputs.filter(isBool);
  expectTypeOf(flags).toEqualTypeOf<boolean[]>();
  expect(flags).toStrictEqual([false, true]);
});
