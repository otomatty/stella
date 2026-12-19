// このファイルは書き換えないでください
import source from "../src/q04-11-with-cleanup.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { withCleanup, type Task, finishAfter } from "../src/q04-11-with-cleanup";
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

test("問11 withCleanup", async () => {
  const log: string[] = [];
  const cleanup = () => {
    log.push("片付け");
  };
  await expect(withCleanup(flaky(0, 5).task, cleanup)).resolves.toBe(5);
  await expect(withCleanup(failing("x"), cleanup)).rejects.toThrow("x");
  expect(log).toEqual(["片付け", "片付け"]);
  expectTypeOf(withCleanup).parameters.toEqualTypeOf<[Task, () => void]>();
  expectTypeOf(withCleanup).returns.toEqualTypeOf<Promise<number>>();
});

test("finishAfter の確認", async () => {
  expectTypeOf(finishAfter).toEqualTypeOf<
    (task: Task, cleanup: () => Promise<void>) => Promise<number>
  >();
  const log: string[] = [];
  const job = async (): Promise<number> => {
    await Promise.resolve();
    log.push("終了");
    return 0;
  };
  const clean = async (): Promise<void> => {
    await Promise.resolve();
    log.push("後始末");
  };
  await expect(finishAfter(job, clean)).resolves.toBe(0);
  await expect(finishAfter(failing("最初"), clean)).rejects.toThrow("最初");
  await expect(
    finishAfter(failing("最初"), () => Promise.reject(new Error("最後"))),
  ).rejects.toThrow("最後");
  expect(log).toStrictEqual(["終了", "後始末", "後始末"]);
});

test("非同期の実行と例外処理", () => {
  expect(declaration(source, "withCleanup").async).toBe(true);
  expect(
    nodes(declaration(source, "withCleanup").body, "TryStatement").some(
      (t) =>
        nodes(t.finalizer, "BlockStatement").length > 0 &&
        nodes(t.block, "AwaitExpression").length > 0,
    ),
  ).toBe(true);
});
