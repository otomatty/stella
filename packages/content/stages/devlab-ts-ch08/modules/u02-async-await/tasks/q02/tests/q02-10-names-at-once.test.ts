// このファイルは書き換えないでください
import source from "../src/q02-10-names-at-once.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { namesAtOnce } from "../src/q02-10-names-at-once";
afterEach(() => {
  vi.useRealTimers();
});

test("問10 namesAtOnce", async () => {
  await expect(namesAtOnce([2, 4])).resolves.toEqual(["佐藤", "田中"]);
  expectTypeOf(namesAtOnce).returns.toEqualTypeOf<Promise<string[]>>();
});

test("取得の開始と完了を別々に確かめる", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => ({ id, name: `人${id}`, age: id * 10 }));
  const result = namesAtOnce([1, 3], r.load);
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1, 3]);
  r.at(1).finish();
  await vi.advanceTimersByTimeAsync(0);
  r.at(0).finish();
  await expect(result).resolves.toStrictEqual(["人1", "人3"]);
});

test("namesAtOnce の境界と組み合わせ（1）", async () => {
  await expect(namesAtOnce([2, 99])).rejects.toThrow("ユーザー 99 はいません");
});

test("namesAtOnce の境界と組み合わせ（2）", async () => {
  await expect(namesAtOnce([])).resolves.toStrictEqual([]);
  await expect(namesAtOnce([2, 2])).resolves.toStrictEqual(["佐藤", "佐藤"]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["namesAtOnce"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
