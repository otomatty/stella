// このファイルは書き換えないでください
import source from "../src/q02-18-run-in-order.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { runInOrder, recorded } from "../src/q02-18-run-in-order";
// 始まりと終わりを log に残す task を作る。failAt 番目の task は失敗する
const createTasks = (values: string[], failAt = -1) => {
  const log: string[] = [];
  const tasks = values.map((value, i) => async () => {
    log.push(`開始 ${value}`);
    await Promise.resolve();
    log.push(`終了 ${value}`);
    if (i === failAt) {
      throw new Error(`${value} は失敗`);
    }
    return value;
  });
  return { log, tasks };
};
afterEach(() => {
  vi.useRealTimers();
});

test("問18 runInOrder", async () => {
  const { log, tasks } = createTasks(["a", "b"]);
  await expect(runInOrder(tasks)).resolves.toEqual(["a", "b"]);
  expect(log).toEqual(["開始 a", "終了 a", "開始 b", "終了 b"]);
  expectTypeOf(runInOrder).returns.toEqualTypeOf<Promise<string[]>>();
});

test("recorded の確認", async () => {
  expectTypeOf(recorded).toEqualTypeOf<
    (tasks: readonly (() => Promise<string>)[], log: string[]) => Promise<string[]>
  >();
  const log: string[] = [];
  await expect(recorded(createTasks(["A", "B", "C"], 1).tasks, log)).rejects.toThrow("B は失敗");
  expect(log).toStrictEqual(["開始 0", "成功 0", "終了 0", "開始 1", "終了 1"]);
  await expect(recorded(createTasks(["a"]).tasks, [])).resolves.toStrictEqual(["a"]);
  await expect(runInOrder([])).resolves.toStrictEqual([]);
  const failure = createTasks(["a", "b"], 0);
  await expect(runInOrder(failure.tasks)).rejects.toThrow("a は失敗");
  expect(failure.log).toStrictEqual(["開始 a", "終了 a"]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["runInOrder"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
