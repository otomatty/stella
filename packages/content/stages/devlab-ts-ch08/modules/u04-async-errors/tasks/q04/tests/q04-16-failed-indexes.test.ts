// このファイルは書き換えないでください
import source from "../src/q04-16-failed-indexes.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { failedIndexes, retryFailed, type Task } from "../src/q04-16-failed-indexes";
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

test("問16 failedIndexes", async () => {
  await expect(
    failedIndexes([flaky(0, 1).task, failing("x"), flaky(0, 3).task, failing("y")]),
  ).resolves.toEqual([1, 3]);
  expectTypeOf(failedIndexes).returns.toEqualTypeOf<Promise<number[]>>();
});

test("retryFailed の確認", async () => {
  expectTypeOf(retryFailed).toEqualTypeOf<(tasks: readonly Task[]) => Promise<number[]>>();
  const a = flaky(0, 0);
  const b = flaky(1, 4);
  const c = flaky(3, 4);
  await expect(
    retryFailed([
      a.task,
      b.task,
      c.task,
      () => {
        throw new Error("即時");
      },
    ]),
  ).resolves.toStrictEqual([2, 3]);
  expect([a.counter.calls, b.counter.calls, c.counter.calls]).toStrictEqual([1, 2, 2]);
  await expect(retryFailed([])).resolves.toStrictEqual([]);
  await expect(failedIndexes([a.task, failing("失敗")])).resolves.toStrictEqual([1]);
});

test("非同期の実行と例外処理", () => {
  expect(declaration(source, "failedIndexes").async).toBe(true);
  expect(
    nodes(declaration(source, "failedIndexes").body, "CallExpression").some((c) =>
      nodes(c.callee, "Identifier").some((i) => i.name === "allSettled"),
    ),
  ).toBe(true);
});
