// このファイルは書き換えないでください
import source from "../src/q02-15-count-found.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { countFound } from "../src/q02-15-count-found";
afterEach(() => {
  vi.useRealTimers();
});

test("問15 countFound", async () => {
  await expect(countFound([1, 9, 3, 8])).resolves.toBe(2);
  await expect(countFound([])).resolves.toBe(0);
  expectTypeOf(countFound).returns.toEqualTypeOf<Promise<number>>();
});

test("取得の開始と完了を別々に確かめる", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => ({ id, name: `人${id}`, age: id * 10 }));
  const result = countFound([1, 3], r.load);
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1]);
  r.at(0).finish();
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1, 3]);
  r.at(1).finish();
  await expect(result).resolves.toBe(2);
});

test("途中の失敗だけを飛ばす", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => ({ id, name: `人${id}`, age: id * 10 }));
  const result = countFound([1, 2, 3], r.load);
  await vi.advanceTimersByTimeAsync(0);
  r.at(0).fail(new Error("見つかりません"));
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1, 2]);
  r.at(1).finish();
  await vi.advanceTimersByTimeAsync(0);
  r.at(2).finish();
  await expect(result).resolves.toBe(2);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["countFound"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
