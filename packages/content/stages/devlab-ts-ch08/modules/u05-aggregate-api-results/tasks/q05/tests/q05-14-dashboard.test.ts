// このファイルは書き換えないでください
import source from "../src/q05-14-dashboard.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { vi, afterEach, expect, expectTypeOf, test } from "vitest";
import { dashboard, type Post } from "../src/q05-14-dashboard";
test("問14 dashboard", async () => {
  await expect(dashboard([1, 3, 9, 4])).resolves.toEqual([
    { name: "山田", postCount: 3 },
    { name: "鈴木", postCount: null },
    { name: "田中", postCount: 0 },
  ]);
  expectTypeOf(dashboard).returns.toEqualTypeOf<
    Promise<{ name: string; postCount: number | null }[]>
  >();
});

afterEach(() => {
  vi.useRealTimers();
});

test("取得の開始と完了を別々に確かめる", async () => {
  vi.useFakeTimers();
  const users = controlled((id) => ({ id, name: String(id) }));
  const posts = controlled((id): Post[] =>
    id === 4 ? [] : [{ id: 1, userId: id, title: "投稿" }],
  );
  const p = dashboard([4, 9, 3, 1], { getUser: users.load, getPosts: posts.load });
  await vi.advanceTimersByTimeAsync(0);
  expect(users.calls).toStrictEqual([4, 9, 3, 1]);
  expect(posts.calls).toStrictEqual([4, 9, 3, 1]);
  posts.at(2).fail(new Error("投稿"));
  users.at(1).fail(new Error("利用者"));
  for (const i of [3, 2, 0]) {
    users.at(i).finish();
  }
  for (const i of [3, 1, 0]) {
    posts.at(i).finish();
  }
  await expect(p).resolves.toStrictEqual([
    { name: "4", postCount: 0 },
    { name: "3", postCount: null },
    { name: "1", postCount: 1 },
  ]);
  await expect(dashboard([])).resolves.toStrictEqual([]);
});

test("取得失敗と投稿なしを区別する", async () => {
  await expect(dashboard([3, 9, 4, 3])).resolves.toStrictEqual([
    { name: "鈴木", postCount: null },
    { name: "田中", postCount: 0 },
    { name: "鈴木", postCount: null },
  ]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["dashboard"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
