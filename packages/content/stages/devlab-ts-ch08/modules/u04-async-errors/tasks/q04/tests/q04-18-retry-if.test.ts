// このファイルは書き換えないでください
import source from "../src/q04-18-retry-if.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { retryIf, type Task, retryStatus } from "../src/q04-18-retry-if";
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

test("問18 retryIf", async () => {
  const ok = flaky(2, 5);
  await expect(retryIf(ok.task, 3, () => true)).resolves.toBe(5);
  const stop = flaky(2, 5);
  await expect(retryIf(stop.task, 3, () => false)).rejects.toThrow("失敗 1");
  expect(stop.counter.calls).toBe(1);
  const some = flaky(9, 5);
  const onlyFirst = (error: unknown) => error instanceof Error && error.message === "失敗 1";
  await expect(retryIf(some.task, 5, onlyFirst)).rejects.toThrow("失敗 2");
  expect(some.counter.calls).toBe(2);
  expectTypeOf(retryIf).parameters.toEqualTypeOf<[Task, number, (error: unknown) => boolean]>();
  expectTypeOf(retryIf).returns.toEqualTypeOf<Promise<number>>();
});

test("回数を検査してから開始する", async () => {
  const invalid = flaky(0, 0);
  await expect(retryIf(invalid.task, 0, () => true)).rejects.toThrow(Error);
  await expect(retryIf(invalid.task, 1.5, () => true)).rejects.toThrow(Error);
  expect(invalid.counter.calls).toBe(0);
});

test("retryStatus の確認", async () => {
  expectTypeOf(retryStatus).toEqualTypeOf<
    (
      task: Task,
      attempts: number,
      transient: (error: unknown) => boolean,
      record: (message: string) => void,
    ) => Promise<number>
  >();
  const log: string[] = [];
  const record = (s: string): void => {
    log.push(s);
  };
  await expect(retryStatus(flaky(2, 8).task, 3, () => true, record)).resolves.toBe(8);
  const stop = flaky(9, 0);
  await expect(retryStatus(stop.task, 4, () => false, record)).rejects.toThrow("失敗 1");
  expect(stop.counter.calls).toBe(1);
  expect(log).toStrictEqual(["失敗 1", "失敗 2", "失敗 1"]);
});

test("非同期の実行と例外処理", () => {
  expect(declaration(source, "retryIf").async).toBe(true);
  expect(
    nodes(declaration(source, "retryIf").body, "TryStatement").some(
      (t) =>
        nodes(t.handler, "CatchClause").length > 0 && nodes(t.block, "AwaitExpression").length > 0,
    ),
  ).toBe(true);
});
