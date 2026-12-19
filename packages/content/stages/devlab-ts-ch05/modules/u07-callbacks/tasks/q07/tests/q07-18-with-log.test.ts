// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { withLog, mapLogged } from "../src/q07-18-with-log";
test("問18 withLog", () => {
  const log: string[] = [];
  expect(withLog(log, (n) => n * 2, 5)).toBe(10);
  expect(log).toEqual(["call(5)"]);
  expectTypeOf(withLog).parameters.toEqualTypeOf<[string[], (n: number) => number, number]>();
  expectTypeOf(withLog).returns.toEqualTypeOf<number>();
});

test("コールバックより先に記録する", () => {
  const log = ["先"];
  expect(
    withLog(
      log,
      (n) => {
        log.push("中");
        return -n;
      },
      3,
    ),
  ).toBe(-3);
  expect(log).toStrictEqual(["先", "call(3)", "中"]);
});

test("mapLogged の確認", () => {
  expect(mapLogged([], [1, 2], (n) => n * 2)).toStrictEqual([2, 4]);
  expect(mapLogged([], [1], (n) => n + 1, 0)).toStrictEqual([]);
  expectTypeOf(mapLogged).toEqualTypeOf<
    (
      log: string[],
      values: readonly number[],
      fn: (n: number) => number,
      limit?: number,
    ) => number[]
  >();
  const lines = ["前"];
  expect(mapLogged(lines, [4, 2, 3], (n) => n - 1, 2)).toStrictEqual([3, 1]);
  expect(lines).toStrictEqual(["前", "call(4)", "call(2)"]);
});

test("不正な上限なら操作前に中断する", () => {
  const lines: string[] = [];
  let n = 0;
  expect(() =>
    mapLogged(
      lines,
      [1, 2],
      (x) => {
        n++;
        return x;
      },
      1.5,
    ),
  ).toThrow(RangeError);
  expect(() => mapLogged(lines, [1, 2], (x) => x, -1)).toThrow(RangeError);
  expect(lines).toEqual([]);
  expect(n).toBe(0);
});
