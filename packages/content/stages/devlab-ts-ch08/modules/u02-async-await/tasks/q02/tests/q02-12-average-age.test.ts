// このファイルは書き換えないでください
import source from "../src/q02-12-average-age.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { averageAge } from "../src/q02-12-average-age";
afterEach(() => {
  vi.useRealTimers();
});

test("問12 averageAge", async () => {
  await expect(averageAge([1, 2])).resolves.toBe(26.5);
  await expect(averageAge([])).resolves.toBe(0);
  expectTypeOf(averageAge).returns.toEqualTypeOf<Promise<number>>();
});

test("取得の開始と完了を別々に確かめる", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => ({ id, name: `人${id}`, age: id * 10 }));
  const result = averageAge([1, 3], r.load);
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1, 3]);
  r.at(1).finish();
  await vi.advanceTimersByTimeAsync(0);
  r.at(0).finish();
  await expect(result).resolves.toBe(20);
});

test("averageAge の境界と組み合わせ（1）", async () => {
  await expect(averageAge([2, 99])).rejects.toThrow("ユーザー 99 はいません");
});

test("averageAge の境界と組み合わせ（2）", async () => {
  await expect(averageAge([4, 4, 4])).resolves.toBe(20);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["averageAge"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
