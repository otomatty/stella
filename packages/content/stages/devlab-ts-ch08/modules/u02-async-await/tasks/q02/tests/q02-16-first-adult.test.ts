// このファイルは書き換えないでください
import source from "../src/q02-16-first-adult.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { firstAdult, firstPerGroup, type User, fetchUser } from "../src/q02-16-first-adult";
afterEach(() => {
  vi.useRealTimers();
});

test("問16 firstAdult", async () => {
  await expect(firstAdult([2, 9, 4, 1])).resolves.toBe("田中");
  await expect(firstAdult([2])).resolves.toBeUndefined();
  expectTypeOf(firstAdult).returns.toEqualTypeOf<Promise<string | undefined>>();
});

test("取得の開始と完了を別々に確かめる", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => ({ id, name: `人${id}`, age: id * 10 }));
  const result = firstAdult([1, 3], r.load);
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1]);
  r.at(0).finish();
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1, 3]);
  r.at(1).finish();
  await expect(result).resolves.toBe("人3");
});

test("境界と組み合わせ", async () => {
  const calls: number[] = [];
  await expect(
    firstAdult([0, 1, 2, 3], (id) => {
      calls.push(id);
      return id === 0
        ? Promise.reject(new Error("不明"))
        : Promise.resolve({ id, age: id * 10, name: String(id) });
    }),
  ).resolves.toBe("2");
  expect(calls).toStrictEqual([0, 1, 2]);
  await expect(firstAdult([])).resolves.toBeUndefined();
});

test("firstPerGroup の確認", async () => {
  expectTypeOf(firstPerGroup).toEqualTypeOf<
    (
      groups: readonly (readonly number[])[],
      load: typeof fetchUser,
    ) => Promise<(string | undefined)[]>
  >();
  const calls: number[] = [];
  const load = (id: number): Promise<User> => {
    calls.push(id);
    return Promise.resolve({ id, name: String(id), age: id * 10 });
  };
  await expect(firstPerGroup([[1, 2, 3], [], [4, 1]], load)).resolves.toStrictEqual([
    "2",
    undefined,
    "4",
  ]);
  expect(calls).toStrictEqual([1, 4, 2]);
  await expect(firstPerGroup([], load)).resolves.toStrictEqual([]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["firstAdult"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
