import { describe, expect, expectTypeOf, test } from "vitest";
import { applyRule, countIf, findFirst, repeatCall, checkout } from "../src/q07-callback";

describe("applyRule", () => {
  test("それぞれに rule を当てはめる", () => {
    expect(applyRule([100, 200], (p) => p * 2)).toEqual([200, 400]);
    expect(applyRule([1000, 1500], (p) => Math.floor(p * 0.9))).toEqual([900, 1350]);
    expect(applyRule([], (p) => p)).toEqual([]);
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(applyRule).parameters.toEqualTypeOf<
      [readonly number[], (price: number) => number]
    >();
    expectTypeOf(applyRule).returns.toEqualTypeOf<number[]>();
  });
});

describe("countIf", () => {
  test("predicate が true の数", () => {
    expect(countIf(["a", "bb", "ccc"], (s) => s.length >= 2)).toBe(2);
    expect(countIf([], () => true)).toBe(0);
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(countIf).parameters.toEqualTypeOf<
      [readonly string[], (item: string) => boolean]
    >();
    expectTypeOf(countIf).returns.toEqualTypeOf<number>();
  });
});

describe("findFirst", () => {
  test("最初に見つかった要素", () => {
    expect(findFirst([1, 4, 6], (n) => n % 2 === 0)).toBe(4);
    expect(findFirst([1, 3], (n) => n % 2 === 0)).toBeUndefined();
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(findFirst).parameters.toEqualTypeOf<[readonly number[], (n: number) => boolean]>();
    expectTypeOf(findFirst).returns.toEqualTypeOf<number | undefined>();
  });
});

describe("repeatCall", () => {
  test("times 回、何回目かを渡して呼ぶ", () => {
    const calls: number[] = [];
    repeatCall(3, (i) => {
      calls.push(i);
    });
    expect(calls).toEqual([0, 1, 2]);
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(repeatCall).parameters.toEqualTypeOf<[number, (i: number) => void]>();
    expectTypeOf(repeatCall).returns.toBeVoid();
  });
});

test("checkout の確認", () => {
  expect(checkout({ rule: (n) => n - 1, log: [] }, [1, 3], [0])).toStrictEqual({
    total: 2,
    count: 2,
    first: 0,
  });
  expect(checkout({ rule: (n) => n * 2, minimum: 10, log: [] }, [1, 2])).toStrictEqual({
    total: 0,
    count: 0,
    first: undefined,
  });
  expect(checkout({ rule: (n) => n, log: [] })).toStrictEqual({
    total: 0,
    count: 0,
    first: undefined,
  });

  expectTypeOf(checkout).toEqualTypeOf<
    (
      options: { rule: (n: number) => number; minimum?: number; log: string[] },
      ...baskets: (readonly number[])[]
    ) => { total: number; count: number; first: number | undefined }
  >();
  const log = ["前"];
  const seen: number[] = [];
  expect(
    checkout(
      {
        log,
        rule: (n) => {
          seen.push(n);
          return n * 3;
        },
        minimum: 6,
      },
      Object.freeze([1, 2]),
      [4],
    ),
  ).toStrictEqual({ total: 18, count: 2, first: 6 });
  expect(log).toStrictEqual(["前", "3: 除外", "6: 採用", "12: 採用"]);
  expect(seen).toStrictEqual([1, 2, 4]);
});
