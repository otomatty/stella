// このファイルは書き換えないでください
import source from "../src/q05-20-load-in-batches.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { vi, beforeEach, afterEach, expect, expectTypeOf, test } from "vitest";
import {
  loadInBatches,
  loadRetried,
  type User,
  getUser,
  getHttpUser,
} from "../src/q05-20-load-in-batches";
test("問20 loadInBatches", async () => {
  await expect(loadInBatches([1, 2, 3, 4], 3)).resolves.toEqual(["山田", "佐藤", "鈴木", "田中"]);
  await expect(loadInBatches([4, 1], 1)).resolves.toEqual(["田中", "山田"]);
  await expect(loadInBatches([1], 0)).rejects.toThrow(Error);
  expectTypeOf(loadInBatches).returns.toEqualTypeOf<Promise<string[]>>();
});

const request = vi.fn<typeof fetch>();
beforeEach(() => {
  request.mockReset();
  vi.stubGlobal("fetch", request);
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

test("同じ組は同時に始め、全員そろってから次の組へ進む", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => ({ id, name: `人${id}` }));
  const p = loadInBatches([7, 2, 9, 2, 4], 2, r.load);
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([7, 2]);
  r.at(1).finish();
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([7, 2]);
  r.at(0).finish();
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([7, 2, 9, 2]);
  r.at(2).finish();
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([7, 2, 9, 2]);
  r.at(3).finish();
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([7, 2, 9, 2, 4]);
  r.at(4).finish();
  await expect(p).resolves.toStrictEqual(["人7", "人2", "人9", "人2", "人4"]);
});

test("失敗時は次の組を始めない", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => ({ id, name: `人${id}` }));
  const err = new Error("中断");
  const p = loadInBatches([1, 2, 3], 2, r.load);
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1, 2]);
  r.at(0).fail(err);
  r.at(1).finish();
  await expect(p).rejects.toBe(err);
  expect(r.calls).toStrictEqual([1, 2]);
  await expect(loadInBatches([1], 1.5, r.load)).rejects.toThrow(Error);
  await expect(loadInBatches([], 1, r.load)).resolves.toStrictEqual([]);
  expect(r.calls).toStrictEqual([1, 2]);
});

test("loadRetried の確認", async () => {
  expectTypeOf(loadRetried).toEqualTypeOf<
    (
      ids: readonly number[],
      size: number,
      load: typeof getUser,
      retryable: (error: unknown) => boolean,
    ) => Promise<string[]>
  >();
  const calls: number[] = [];
  const load = (id: number): Promise<User> => {
    calls.push(id);
    return id === 1 && calls.filter((x) => x === 1).length === 1
      ? Promise.reject(new Error("一時停止"))
      : Promise.resolve({ id, name: String(id) });
  };
  await expect(loadRetried([1, 2, 3], 2, load, () => true)).resolves.toStrictEqual(["1", "2", "3"]);
  expect(calls).toStrictEqual([1, 2, 1, 3]);
  let attempts = 0;
  const fail = (): Promise<User> => {
    attempts++;
    return Promise.reject(new Error("無効"));
  };
  await expect(loadRetried([1, 2], 1, fail, () => false)).rejects.toThrow("無効");
  expect(attempts).toBe(1);
  await expect(loadRetried([1, 2], 1, fail, () => true)).rejects.toThrow("無効");
  expect(attempts).toBe(3);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["loadInBatches"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});

test("HTTPの結果から利用者を作り、失敗したIDだけ再取得する", async () => {
  expectTypeOf(getHttpUser).toEqualTypeOf<typeof getUser>();
  const attempts: number[] = [];
  request.mockImplementation((url) => {
    const path = url instanceof Request ? url.url : String(url);
    const id = Number(/^https:\/\/api\.example\.com\/users\/(\d+)\/name$/.exec(path)?.[1]);
    attempts.push(id);
    const retry = id === 7 && attempts.filter((n) => n === 7).length === 1;
    return Promise.resolve(
      retry ? new Response("不可", { status: 503 }) : new Response(id === 2 ? "" : `利用者${id}`),
    );
  });
  await expect(
    loadRetried([7, 2, 9], 2, getHttpUser, (e) => e instanceof Error && e.message === "HTTP 503"),
  ).resolves.toStrictEqual(["利用者7", "", "利用者9"]);
  expect(attempts).toEqual([7, 2, 7, 9]);
  request.mockResolvedValueOnce(new Response("見つかりません", { status: 404 }));
  await expect(getHttpUser(3)).rejects.toThrow("HTTP 404");
  const error = new Error("中断");
  request.mockRejectedValueOnce(error);
  await expect(getHttpUser(1)).rejects.toBe(error);
  await expect(getHttpUser(0)).resolves.toStrictEqual({ id: 0, name: "利用者0" });
  expect(request).toHaveBeenCalledTimes(7);
});
