// このファイルは書き換えないでください
import { expectTypeOf, expect, test } from "vitest";
import { sumBy } from "../src/q07-09-sum-by";
test("問9 sumBy", () => {
  expect(sumBy([{ price: 100 }, { price: 50 }], (x) => x.price)).toBe(150);
  expect(sumBy(["ab", "c"], (s) => s.length)).toBe(3);
});

test("境界と組み合わせ", () => {
  expect(sumBy([{ x: 2 }, { x: 4 }], (row) => row.x * row.x)).toBe(20);
  expect(sumBy(["ab", "b"], (s) => (s.startsWith("a") ? 1 : -1))).toBe(0);
  expect(sumBy<number>([], (n) => n * n)).toBe(0);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(sumBy).toEqualTypeOf<<T>(items: readonly T[], fn: (item: T) => number) => number>();
  expectTypeOf(sumBy<number>).returns.toEqualTypeOf<number>();
  expectTypeOf(sumBy<{ id: number; active: boolean }>).returns.toEqualTypeOf<number>();
});
