// このファイルは書き換えないでください
import source from "../src/q02-19-run-at-once.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { runAtOnce, parallelResults } from "../src/q02-19-run-at-once";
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

test("問19 runAtOnce", async () => {
  const { log, tasks } = createTasks(["a", "b"]);
  await expect(runAtOnce(tasks)).resolves.toEqual(["a", "b"]);
  expect(log.slice(0, 2)).toEqual(["開始 a", "開始 b"]);
  expectTypeOf(runAtOnce).returns.toEqualTypeOf<Promise<string[]>>();
});

test("parallelResults の確認", async () => {
  expectTypeOf(parallelResults).toEqualTypeOf<
    (tasks: readonly (() => Promise<string>)[]) => Promise<{ values: string[]; failed: number[] }>
  >();
  const x = createTasks(["a", "b", ""], 1);
  await expect(parallelResults(x.tasks)).resolves.toStrictEqual({ values: ["a", ""], failed: [1] });
  expect(x.log.slice(0, 3)).toStrictEqual(["開始 a", "開始 b", "開始 "]);
  await expect(parallelResults([])).resolves.toStrictEqual({ values: [], failed: [] });
  await expect(runAtOnce(createTasks(["x", "y"], 1).tasks)).rejects.toThrow("y は失敗");
});

test("取得の開始と完了を別々に確かめる", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => String(id));
  const p = runAtOnce([() => r.load(1), () => r.load(2)]);
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1, 2]);
  r.at(1).finish();
  r.at(0).finish();
  await expect(p).resolves.toStrictEqual(["1", "2"]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["runAtOnce"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
