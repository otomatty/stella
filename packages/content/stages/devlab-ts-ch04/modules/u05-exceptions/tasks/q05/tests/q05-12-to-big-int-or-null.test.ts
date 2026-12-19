// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { toBigIntOrNull, bigTotal } from "../src/q05-12-to-big-int-or-null";
test("問12 toBigIntOrNull", () => {
  expect(toBigIntOrNull("123")).toBe(123n);
  expect(toBigIntOrNull("1.5")).toBeNull();
  expectTypeOf(toBigIntOrNull).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(toBigIntOrNull).returns.toEqualTypeOf<bigint | null>();
});

test("bigTotal の確認", () => {
  expect(bigTotal(["1", "?", "9007199254740993"])).toBe(9007199254740994n);
  expect(bigTotal([" ", "x"])).toBe(null);
  expect(bigTotal(["0"])).toBe(0n);
  expectTypeOf(bigTotal).toEqualTypeOf<(inputs: readonly string[]) => bigint | null>();
});
