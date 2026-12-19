// このファイルは書き換えないでください
import source from "../src/q05-07-missing-ids.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { vi, afterEach, expect, expectTypeOf, test } from "vitest";
import { missingIds } from "../src/q05-07-missing-ids";
test("問7 missingIds", async () => {
  await expect(missingIds([1, 9, 2, 8])).resolves.toEqual([9, 8]);
  await expect(missingIds([1])).resolves.toEqual([]);
  expectTypeOf(missingIds).returns.toEqualTypeOf<Promise<number[]>>();
});

afterEach(() => {
  vi.useRealTimers();
});

test("取得の開始と完了を別々に確かめる", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => ({ id, name: `人${id}` }));
  const p = missingIds([2, 0, 1], r.load);
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([2, 0, 1]);
  r.at(2).finish();
  r.at(1).fail(new Error("切断"));
  r.at(0).finish();
  await expect(p).resolves.toStrictEqual([0]);
});

test("境界と組み合わせ", async () => {
  await expect(missingIds([9, 9, 1, 0])).resolves.toStrictEqual([9, 9, 0]);
  await expect(missingIds([])).resolves.toStrictEqual([]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["missingIds"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
