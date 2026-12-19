// このファイルは書き換えないでください
import source from "../src/q03-10-count-done.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { countDone, checkGoal } from "../src/q03-10-count-done";
// 本物の通信をしないように、fetch を差し替える
const fetchMock = vi.fn<typeof fetch>();

const respond = (body: unknown, status = 200) => {
  fetchMock.mockResolvedValueOnce(new Response(JSON.stringify(body), { status }));
};
beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test("問10 countDone", async () => {
  respond([
    { id: 1, title: "買い物", done: false },
    { id: 2, title: "掃除", done: true },
  ]);
  await expect(countDone()).resolves.toBe(1);
  respond("todos");
  await expect(countDone()).rejects.toThrow("TODO の形が違います");
  expectTypeOf(countDone).returns.toEqualTypeOf<Promise<number>>();
});

test("HTTP エラーを先に扱う", async () => {
  fetchMock.mockResolvedValueOnce(new Response("本文なし", { status: 503 }));
  await expect(countDone()).rejects.toThrow("HTTP 503");
});

test("checkGoal の確認", async () => {
  expectTypeOf(checkGoal).toEqualTypeOf<
    (goal: number) => Promise<{ done: number; reached: boolean }>
  >();
  respond([
    { id: 1, title: "a", done: false },
    { id: 2, title: "b", done: true },
  ]);
  await expect(checkGoal(1)).resolves.toStrictEqual({ done: 1, reached: true });
  respond([]);
  await expect(checkGoal(1)).resolves.toStrictEqual({ done: 0, reached: false });
  expect(fetchMock).toHaveBeenCalledTimes(2);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["countDone"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
