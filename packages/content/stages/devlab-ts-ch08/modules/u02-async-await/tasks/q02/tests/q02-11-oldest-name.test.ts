// このファイルは書き換えないでください
import source from "../src/q02-11-oldest-name.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { oldestName } from "../src/q02-11-oldest-name";
afterEach(() => {
  vi.useRealTimers();
});

test("問11 oldestName", async () => {
  await expect(oldestName([1, 3, 4])).resolves.toBe("鈴木");
  await expect(oldestName([])).resolves.toBeUndefined();
  expectTypeOf(oldestName).returns.toEqualTypeOf<Promise<string | undefined>>();
});

test("取得の開始と完了を別々に確かめる", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => ({ id, name: `人${id}`, age: id * 10 }));
  const result = oldestName([1, 3], r.load);
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1, 3]);
  r.at(1).finish();
  await vi.advanceTimersByTimeAsync(0);
  r.at(0).finish();
  await expect(result).resolves.toBe("人3");
});

test("oldestName の境界と組み合わせ（1）", async () => {
  await expect(oldestName([2, 99])).rejects.toThrow("ユーザー 99 はいません");
});

test("oldestName の境界と組み合わせ（2）", async () => {
  await expect(
    oldestName([1, 2], (id) => Promise.resolve({ id, age: 10, name: String(id) })),
  ).resolves.toBe("1");
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["oldestName"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
