// このファイルは書き換えないでください
import source from "../src/q02-20-until-failure.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { untilFailure, batchUntilFailure } from "../src/q02-20-until-failure";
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

test("問20 untilFailure", async () => {
  const { log, tasks } = createTasks(["a", "b", "c"], 1);
  await expect(untilFailure(tasks)).resolves.toEqual(["a"]);
  expect(log).not.toContain("開始 c");
  const all = createTasks(["x", "y"]);
  await expect(untilFailure(all.tasks)).resolves.toEqual(["x", "y"]);
  expectTypeOf(untilFailure).returns.toEqualTypeOf<Promise<string[]>>();
});

test("batchUntilFailure の確認", async () => {
  expectTypeOf(batchUntilFailure).toEqualTypeOf<
    (
      groups: readonly (readonly (() => Promise<string>)[])[],
      done: (index: number) => void,
    ) => Promise<{ values: string[]; stoppedAt: number | undefined }>
  >();
  const log: number[] = [];
  const finish = (i: number): void => {
    log.push(i);
  };
  const first = createTasks(["A", "B"]);
  const bad = createTasks(["X", "Y"], 1);
  const last = createTasks(["Z"]);
  await expect(
    batchUntilFailure([first.tasks, [], bad.tasks, last.tasks], finish),
  ).resolves.toStrictEqual({ values: ["A", "B"], stoppedAt: 2 });
  expect(log).toStrictEqual([0, 1, 2]);
  expect(last.log).toStrictEqual([]);
  expect(first.log.slice(0, 2)).toStrictEqual(["開始 A", "開始 B"]);
  await expect(batchUntilFailure([], finish)).resolves.toStrictEqual({
    values: [],
    stoppedAt: undefined,
  });
  await expect(untilFailure([])).resolves.toStrictEqual([]);
  await expect(untilFailure(createTasks(["a"], 0).tasks)).resolves.toStrictEqual([]);
});

test("失敗しても同じ組の終了を待つ", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => String(id));
  const done: number[] = [];
  const p = batchUntilFailure([[() => r.load(1), () => r.load(2)], [() => r.load(3)]], (i) => {
    done.push(i);
  });
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1, 2]);
  r.at(1).fail(new Error("失敗"));
  await vi.advanceTimersByTimeAsync(0);
  expect(done).toStrictEqual([]);
  r.at(0).finish();
  await expect(p).resolves.toStrictEqual({ values: [], stoppedAt: 0 });
  expect(done).toStrictEqual([0]);
  expect(r.calls).toStrictEqual([1, 2]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["untilFailure"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
