// このファイルは書き換えないでください
import source from "../src/q02-08-sum-ages-at-once.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { sumAgesAtOnce, fetchUser } from "../src/q02-08-sum-ages-at-once";
afterEach(() => {
  vi.useRealTimers();
});

test("問8 sumAgesAtOnce", async () => {
  await expect(sumAgesAtOnce(3, 4)).resolves.toBe(72);
  expectTypeOf(sumAgesAtOnce).parameters.toEqualTypeOf<[number, number, typeof fetchUser?]>();
  expectTypeOf(sumAgesAtOnce).returns.toEqualTypeOf<Promise<number>>();
});

test("取得の開始と完了を別々に確かめる", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => ({ id, name: `人${id}`, age: id * 10 }));
  const result = sumAgesAtOnce(1, 3, r.load);
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1, 3]);
  r.at(1).finish();
  await vi.advanceTimersByTimeAsync(0);
  r.at(0).finish();
  await expect(result).resolves.toBe(40);
});

test("境界と組み合わせ", async () => {
  await expect(sumAgesAtOnce(2, 99)).rejects.toThrow("ユーザー 99 はいません");
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["sumAgesAtOnce"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
