// このファイルは書き換えないでください
import source from "../src/q04-20-settle-all.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { settleAll, settleWithRetry, type Task } from "../src/q04-20-settle-all";
// 呼ばれた回数を数え、最初の failTimes 回は "失敗 1" のような Error で失敗する task を作る
const flaky = (failTimes: number, value: number) => {
  const counter = { calls: 0 };
  const task = async () => {
    counter.calls += 1;
    await Promise.resolve();
    if (counter.calls <= failTimes) {
      throw new Error(`失敗 ${counter.calls}`);
    }
    return value;
  };
  return { counter, task };
};

// いつも失敗する task
const failing = (message: string) => async (): Promise<number> => {
  await Promise.resolve();
  throw new Error(message);
};

// Error でないものを投げる task
const throwsText = async (): Promise<number> => {
  await Promise.resolve();
  // eslint-disable-next-line @typescript-eslint/only-throw-error -- Error でないものが投げられる場合を作る
  throw "文字列";
};
afterEach(() => {
  vi.useRealTimers();
});

test("問20 settleAll", async () => {
  await expect(
    settleAll([flaky(0, 1).task, failing("x"), throwsText, flaky(0, 4).task]),
  ).resolves.toEqual({ values: [1, 4], errors: ["x", "不明なエラー"] });
  expectTypeOf(settleAll).returns.toEqualTypeOf<Promise<{ values: number[]; errors: string[] }>>();
});

test("settleWithRetry の確認", async () => {
  expectTypeOf(settleWithRetry).toEqualTypeOf<
    (
      tasks: readonly Task[],
      attempts: number,
      retryable: (reason: unknown) => boolean,
      finished: (index: number) => void,
    ) => Promise<{ values: number[]; errors: string[] }>
  >();
  const calls: number[] = [];
  const a = flaky(1, 0);
  const b = flaky(5, 1);
  const c = flaky(0, 3);
  const end = (i: number): void => {
    calls.push(i);
  };
  await expect(
    settleWithRetry([a.task, b.task, c.task], 2, () => true, end),
  ).resolves.toStrictEqual({ values: [0, 3], errors: ["失敗 2"] });
  expect(calls.sort()).toStrictEqual([0, 1, 2]);
  expect([a.counter.calls, b.counter.calls, c.counter.calls]).toStrictEqual([2, 2, 1]);
  await expect(settleWithRetry([flaky(3, 2).task], 3, () => false, end)).resolves.toStrictEqual({
    values: [],
    errors: ["失敗 1"],
  });
  await expect(settleWithRetry([c.task], 0, () => true, end)).rejects.toThrow(Error);
  expect(c.counter.calls).toBe(1);
  await expect(
    settleAll([
      () => {
        throw new Error("即時");
      },
      c.task,
    ]),
  ).resolves.toStrictEqual({ values: [3], errors: ["即時"] });
  await expect(settleAll([])).resolves.toStrictEqual({ values: [], errors: [] });
});

test("取得の開始と完了を別々に確かめる", async () => {
  vi.useFakeTimers();
  const r = controlled((i) => i);
  const order: number[] = [];
  const p = settleWithRetry(
    [() => r.load(7), () => r.load(8)],
    1,
    () => true,
    (i) => {
      order.push(i);
    },
  );
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([7, 8]);
  r.at(1).finish();
  await vi.advanceTimersByTimeAsync(0);
  expect(order).toStrictEqual([1]);
  r.at(0).finish();
  await expect(p).resolves.toStrictEqual({ values: [7, 8], errors: [] });
  expect(order).toStrictEqual([1, 0]);
});

test("非同期の実行と例外処理", () => {
  expect(declaration(source, "settleAll").async).toBe(true);
  expect(
    nodes(declaration(source, "settleAll").body, "CallExpression").some((c) =>
      nodes(c.callee, "Identifier").some((i) => i.name === "allSettled"),
    ),
  ).toBe(true);
});
