// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { parityLabel, signCounts } from "../src/q01-18-parity-label";
test("問18 parityLabel", () => {
  expect(parityLabel(4)).toBe("偶数");
  expect(parityLabel(7)).toBe("奇数");
  expectTypeOf(parityLabel).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(parityLabel).returns.toEqualTypeOf<"偶数" | "奇数">();
});

test("signCounts の確認", () => {
  expect(signCounts([-3, -2, 0, 1, 2])).toStrictEqual({ even: 2, odd: 2, zeros: 1 });
  expect(signCounts([])).toStrictEqual({ even: 0, odd: 0, zeros: 0 });
  expect(signCounts([0, 0])).toStrictEqual({ even: 0, odd: 0, zeros: 2 });
  expectTypeOf(signCounts).toEqualTypeOf<
    (ns: readonly number[]) => { even: number; odd: number; zeros: number }
  >();
});
