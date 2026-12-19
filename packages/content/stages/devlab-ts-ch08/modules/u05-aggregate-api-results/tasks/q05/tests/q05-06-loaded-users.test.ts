// このファイルは書き換えないでください
import source from "../src/q05-06-loaded-users.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { vi, afterEach, expect, expectTypeOf, test } from "vitest";
import { loadedUsers, type User } from "../src/q05-06-loaded-users";
test("問6 loadedUsers", async () => {
  const users = await loadedUsers([1, 9, 2]);
  expect(users.map((u) => u.name)).toEqual(["山田", "佐藤"]);
  expectTypeOf(loadedUsers).returns.toEqualTypeOf<Promise<User[]>>();
});

afterEach(() => {
  vi.useRealTimers();
});

test("取得の開始と完了を別々に確かめる", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => ({ id, name: `人${id}` }));
  const p = loadedUsers([2, 0, 1], r.load);
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([2, 0, 1]);
  r.at(2).finish();
  r.at(1).fail(new Error("切断"));
  r.at(0).finish();
  await expect(p).resolves.toStrictEqual([
    { id: 2, name: "人2" },
    { id: 1, name: "人1" },
  ]);
});

test("境界と組み合わせ", async () => {
  await expect(loadedUsers([9, 0])).resolves.toStrictEqual([]);
  await expect(loadedUsers([])).resolves.toStrictEqual([]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["loadedUsers"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
