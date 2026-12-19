// このファイルは書き換えないでください
import source from "../src/q04-19-finally-log.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { finallyLog, type Task, audit } from "../src/q04-19-finally-log";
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
afterEach(() => {
  vi.useRealTimers();
});

test("問19 finallyLog", async () => {
  const okLog: string[] = [];
  await expect(finallyLog(flaky(0, 5).task, okLog)).resolves.toBe(5);
  expect(okLog).toEqual(["開始", "成功", "終了"]);
  const ngLog: string[] = [];
  await expect(finallyLog(failing("x"), ngLog)).rejects.toThrow("x");
  expect(ngLog).toEqual(["開始", "失敗", "終了"]);
  expectTypeOf(finallyLog).parameters.toEqualTypeOf<[Task, string[]]>();
  expectTypeOf(finallyLog).returns.toEqualTypeOf<Promise<number>>();
});

test("audit の確認", async () => {
  expectTypeOf(audit).toEqualTypeOf<
    (tasks: readonly Task[], log: string[], cleanup: () => Promise<void>) => Promise<number[]>
  >();
  const log: string[] = [];
  const clean = async (): Promise<void> => {
    await Promise.resolve();
    log.push("後始末");
  };
  const tail = flaky(0, 1);
  await expect(audit([flaky(0, 0).task, failing("x"), tail.task], log, clean)).rejects.toThrow("x");
  expect(tail.counter.calls).toBe(0);
  expect(log).toStrictEqual(["開始", "成功", "終了", "開始", "失敗", "終了", "後始末"]);
  log.length = 0;
  await expect(audit([], log, clean)).resolves.toStrictEqual([]);
  expect(log).toStrictEqual(["後始末"]);
  await expect(audit([tail.task], log, clean)).resolves.toStrictEqual([1]);
});

test("非同期の実行と例外処理", () => {
  expect(declaration(source, "finallyLog").async).toBe(true);
  expect(
    nodes(declaration(source, "finallyLog").body, "TryStatement").some(
      (t) =>
        nodes(t.handler, "CatchClause").length > 0 &&
        nodes(t.finalizer, "BlockStatement").length > 0 &&
        nodes(t.block, "AwaitExpression").length > 0,
    ),
  ).toBe(true);
});
