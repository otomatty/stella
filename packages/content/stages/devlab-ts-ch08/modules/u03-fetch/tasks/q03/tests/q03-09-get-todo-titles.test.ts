// このファイルは書き換えないでください
import source from "../src/q03-09-get-todo-titles.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { getTodoTitles, API } from "../src/q03-09-get-todo-titles";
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

test("問9 getTodoTitles", async () => {
  respond([
    { id: 1, title: "買い物", done: false },
    { id: 2, title: "掃除", done: true },
  ]);
  await expect(getTodoTitles()).resolves.toEqual(["買い物", "掃除"]);
  expect(fetchMock).toHaveBeenCalledWith(`${API}/todos`);
  respond([{ id: 1, title: "買い物" }]);
  await expect(getTodoTitles()).rejects.toThrow("TODO の形が違います");
  expectTypeOf(getTodoTitles).returns.toEqualTypeOf<Promise<string[]>>();
});

test("HTTP エラーを先に扱う", async () => {
  fetchMock.mockResolvedValueOnce(new Response("本文なし", { status: 503 }));
  await expect(getTodoTitles()).rejects.toThrow("HTTP 503");
});

test("境界と組み合わせ", async () => {
  respond([
    { id: 1, title: "a", done: false },
    { id: 2, title: "b", done: true },
  ]);
  await expect(getTodoTitles()).resolves.toStrictEqual(["a", "b"]);
  respond([
    { id: 2, title: "b", done: true },
    { id: 1, title: "a", done: "false" },
  ]);
  await expect(getTodoTitles()).rejects.toThrow("TODO の形が違います");
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["getTodoTitles"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
