// このファイルは書き換えないでください
import source from "../src/q05-19-first-available-name.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { vi, afterEach, expect, expectTypeOf, test } from "vitest";
import {
  firstAvailableName,
  firstNames,
  type User,
  getUser,
} from "../src/q05-19-first-available-name";
test("問19 firstAvailableName", async () => {
  await expect(firstAvailableName([9, 8, 2, 1])).resolves.toBe("佐藤");
  await expect(firstAvailableName([9])).resolves.toBeUndefined();
  expectTypeOf(firstAvailableName).returns.toEqualTypeOf<Promise<string | undefined>>();
});

afterEach(() => {
  vi.useRealTimers();
});

test("取得の開始と完了を別々に確かめる", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => ({ id, name: `人${id}` }));
  const out = firstAvailableName([0, 4, 7], r.load);
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([0]);
  r.at(0).fail(new Error("該当なし"));
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([0, 4]);
  r.at(1).finish();
  await expect(out).resolves.toBe("人4");
  expect(r.calls).toStrictEqual([0, 4]);
  await expect(firstAvailableName([], r.load)).resolves.toBeUndefined();
});

test("firstNames の確認", async () => {
  expectTypeOf(firstNames).toEqualTypeOf<
    (
      groups: readonly (readonly number[])[],
      load: typeof getUser,
    ) => Promise<{ names: string[]; empty: number[] }>
  >();
  const seen: number[] = [];
  const load = (id: number): Promise<User> => {
    seen.push(id);
    return id === 9
      ? Promise.reject(new Error("失敗"))
      : Promise.resolve({ id, name: id === 0 ? "" : String(id) });
  };
  await expect(firstNames([[9, 2, 3], [], [0, 1], [9]], load)).resolves.toStrictEqual({
    names: ["2", ""],
    empty: [1, 3],
  });
  expect(seen).toStrictEqual([9, 0, 9, 2]);
  await expect(firstNames([], load)).resolves.toStrictEqual({ names: [], empty: [] });
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["firstAvailableName"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
