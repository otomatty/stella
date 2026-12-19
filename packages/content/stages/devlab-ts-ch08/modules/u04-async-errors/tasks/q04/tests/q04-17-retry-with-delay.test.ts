// このファイルは書き換えないでください
import source from "../src/q04-17-retry-with-delay.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { retryWithDelay, type Task, retrySchedule } from "../src/q04-17-retry-with-delay";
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
afterEach(() => {
  vi.useRealTimers();
});

test("問17 retryWithDelay", async () => {
  vi.useFakeTimers();
  const { counter, task } = flaky(2, 5);
  const result = retryWithDelay(task, 3, 100);
  await vi.advanceTimersByTimeAsync(99);
  expect(counter.calls).toBe(1);
  await vi.advanceTimersByTimeAsync(1);
  expect(counter.calls).toBe(2);
  await vi.advanceTimersByTimeAsync(100);
  await expect(result).resolves.toBe(5);
  expect(counter.calls).toBe(3);
  expectTypeOf(retryWithDelay).parameters.toEqualTypeOf<[Task, number, number]>();
  expectTypeOf(retryWithDelay).returns.toEqualTypeOf<Promise<number>>();
});

test("回数を検査してから開始する", async () => {
  const invalid = flaky(0, 0);
  await expect(retryWithDelay(invalid.task, 0, 10)).rejects.toThrow(Error);
  await expect(retryWithDelay(invalid.task, 1.5, 10)).rejects.toThrow(Error);
  expect(invalid.counter.calls).toBe(0);
});

test("retrySchedule の確認", async () => {
  expectTypeOf(retrySchedule).toEqualTypeOf<
    (task: Task, delays: readonly number[]) => Promise<number>
  >();
  vi.useFakeTimers();
  const a = flaky(2, 0);
  const result = retrySchedule(a.task, [5, 12]);
  await vi.advanceTimersByTimeAsync(4);
  expect(a.counter.calls).toBe(1);
  await vi.advanceTimersByTimeAsync(12);
  expect(a.counter.calls).toBe(2);
  await vi.advanceTimersByTimeAsync(1);
  await expect(result).resolves.toBe(0);
  await expect(retrySchedule(flaky(1, 9).task, [])).rejects.toThrow("失敗 1");
  const bad = flaky(9, 1);
  const check = expect(retryWithDelay(bad.task, 2, 8)).rejects.toThrow("失敗 2");
  await vi.advanceTimersByTimeAsync(8);
  await check;
  expect(vi.getTimerCount()).toBe(0);
});

test("非同期の実行と例外処理", () => {
  expect(declaration(source, "retryWithDelay").async).toBe(true);
  expect(
    nodes(declaration(source, "retryWithDelay").body, "TryStatement").some(
      (t) =>
        nodes(t.handler, "CatchClause").length > 0 && nodes(t.block, "AwaitExpression").length > 0,
    ),
  ).toBe(true);
});
