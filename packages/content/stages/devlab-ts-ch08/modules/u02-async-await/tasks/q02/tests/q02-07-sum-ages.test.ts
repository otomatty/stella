// このファイルは書き換えないでください
import source from "../src/q02-07-sum-ages.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { sumAges, fetchUser } from "../src/q02-07-sum-ages";
afterEach(() => {
  vi.useRealTimers();
});

test("問7 sumAges", async () => {
  await expect(sumAges(1, 2)).resolves.toBe(53);
  expectTypeOf(sumAges).parameters.toEqualTypeOf<[number, number, typeof fetchUser?]>();
  expectTypeOf(sumAges).returns.toEqualTypeOf<Promise<number>>();
});

test("取得の開始と完了を別々に確かめる", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => ({ id, name: `人${id}`, age: id * 10 }));
  const result = sumAges(1, 3, r.load);
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1]);
  r.at(0).finish();
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1, 3]);
  r.at(1).finish();
  await expect(result).resolves.toBe(40);
});

test("境界と組み合わせ", async () => {
  await expect(sumAges(2, 99)).rejects.toThrow("ユーザー 99 はいません");
});

test("失敗したら次を始めない", async () => {
  const calls: number[] = [];
  await expect(
    sumAges(1, 3, (id) => {
      calls.push(id);
      return Promise.reject(new Error("停止"));
    }),
  ).rejects.toThrow("停止");
  expect(calls).toStrictEqual([1]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["sumAges"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
