// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { unreachable, assertRatio } from "../src/q07-13-unreachable";
test("問13 unreachable", () => {
  expect(() => unreachable()).toThrow("ここには来ないはずです");
  expectTypeOf(unreachable).parameters.toEqualTypeOf<[]>();
  expectTypeOf<[ReturnType<typeof unreachable>]>().toEqualTypeOf<[never]>();
});

test("assertRatio の確認", () => {
  expect(assertRatio(4, 2)).toBe(2);
  expect(() => assertRatio(1, 0)).toThrow("ここには来ないはずです");
  expect(() => assertRatio("4", 2)).toThrow("ここには来ないはずです");
  expectTypeOf(assertRatio).toEqualTypeOf<(a: unknown, b: unknown) => number>();
});
