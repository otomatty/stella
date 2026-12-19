// このファイルは書き換えないでください
import source from "../src/q04-08-attempts-needed.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { attemptsNeeded, type Task, attemptLog } from "../src/q04-08-attempts-needed";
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

test("問8 attemptsNeeded", async () => {
  await expect(attemptsNeeded(flaky(2, 5).task, 5)).resolves.toBe(3);
  await expect(attemptsNeeded(flaky(0, 5).task, 5)).resolves.toBe(1);
  await expect(attemptsNeeded(flaky(9, 5).task, 2)).rejects.toThrow("失敗 2");
  expectTypeOf(attemptsNeeded).parameters.toEqualTypeOf<[Task, number]>();
  expectTypeOf(attemptsNeeded).returns.toEqualTypeOf<Promise<number>>();
});

test("回数を検査してから開始する", async () => {
  const invalid = flaky(0, 0);
  await expect(attemptsNeeded(invalid.task, 0)).rejects.toThrow(Error);
  await expect(attemptsNeeded(invalid.task, 1.5)).rejects.toThrow(Error);
  expect(invalid.counter.calls).toBe(0);
});

test("attemptLog の確認", async () => {
  expectTypeOf(attemptLog).toEqualTypeOf<
    (task: Task, max: number, log: number[]) => Promise<number>
  >();
  const log = [9];
  await expect(attemptLog(flaky(1, 4).task, 3, log)).resolves.toBe(2);
  await expect(attemptLog(flaky(3, 4).task, 2, log)).rejects.toThrow("失敗 2");
  expect(log).toStrictEqual([9, 1, 2, 1, 2]);
});

test("非同期の実行と例外処理", () => {
  expect(declaration(source, "attemptsNeeded").async).toBe(true);
  expect(
    nodes(declaration(source, "attemptsNeeded").body, "TryStatement").some(
      (t) =>
        nodes(t.handler, "CatchClause").length > 0 && nodes(t.block, "AwaitExpression").length > 0,
    ),
  ).toBe(true);
});
