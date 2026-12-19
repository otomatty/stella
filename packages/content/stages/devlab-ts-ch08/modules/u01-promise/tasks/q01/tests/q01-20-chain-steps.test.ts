// このファイルは書き換えないでください
import source from "../src/q01-20-chain-steps.ts?raw";
import { declaration, invoked } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { chainSteps, runPlans } from "../src/q01-20-chain-steps";
// ms ミリ秒後に value で解決する Promise
const later = <T>(value: T, ms: number) =>
  new Promise<T>((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, ms);
  });
afterEach(() => {
  vi.useRealTimers();
});

test("問20 chainSteps", async () => {
  const addOne = (n: number) => Promise.resolve(n + 1);
  const times2 = (n: number) => later(n * 2, 5);
  await expect(chainSteps(1, [addOne, times2])).resolves.toBe(4);
  await expect(chainSteps(1, [times2, addOne])).resolves.toBe(3);
  await expect(chainSteps(7, [])).resolves.toBe(7);
  expectTypeOf(chainSteps).returns.toEqualTypeOf<Promise<number>>();
});

test("runPlans の確認", async () => {
  expectTypeOf(runPlans).toEqualTypeOf<
    (
      starts: readonly number[],
      steps: readonly ((n: number) => Promise<number>)[],
      done: (index: number) => void,
    ) => Promise<{ values: number[]; failures: number[] }>
  >();
  const log: number[] = [];
  const called: number[] = [];
  const end = (i: number): void => {
    log.push(i);
  };
  await expect(
    runPlans(
      [0, 1, 2],
      [
        (n) => (n === 1 ? Promise.reject(new Error("停止")) : Promise.resolve(n + 1)),
        (n) => {
          called.push(n);
          return Promise.resolve(n * 2);
        },
      ],
      end,
    ),
  ).resolves.toStrictEqual({ values: [2, 6], failures: [1] });
  expect(called).toStrictEqual([1, 3]);
  expect(log.sort()).toStrictEqual([0, 1, 2]);
  await expect(runPlans([0], [], end)).resolves.toStrictEqual({ values: [0], failures: [] });
  await expect(runPlans([], [], end)).resolves.toStrictEqual({ values: [], failures: [] });
  await expect(
    chainSteps(0, [
      () => Promise.reject(new Error("失敗")),
      (n) => {
        called.push(n);
        return Promise.resolve(n);
      },
    ]),
  ).rejects.toThrow("失敗");
  expect(called).toStrictEqual([1, 3]);
});

test("列ごとに独立して進める", async () => {
  vi.useFakeTimers();
  const trace: number[] = [];
  const task = (n: number): Promise<number> => {
    trace.push(n);
    return later(n, n === 1 ? 10 : 1);
  };
  const result = runPlans([1, 2], [task], (i) => {
    trace.push(10 + i);
  });
  await vi.advanceTimersByTimeAsync(1);
  expect(trace).toStrictEqual([1, 2, 11]);
  await vi.advanceTimersByTimeAsync(9);
  await expect(result).resolves.toStrictEqual({ values: [1, 2], failures: [] });
  expect(trace).toStrictEqual([1, 2, 11, 10]);
});

test("Promise を使って処理する", () => {
  for (const name of ["chainSteps", "runPlans"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
  expect(invoked(source, "chainSteps", "then")).toBe(true);
});
