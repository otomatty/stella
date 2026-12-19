// このファイルは書き換えないでください
import source from "../src/q03-12-get-todos-page.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { getTodosPage, API, type Todo, openTitles } from "../src/q03-12-get-todos-page";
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

test("問12 getTodosPage", async () => {
  respond([{ id: 11, title: "a", done: false }]);
  await expect(getTodosPage(2, 10)).resolves.toEqual([{ id: 11, title: "a", done: false }]);
  expect(fetchMock).toHaveBeenCalledWith(`${API}/todos?page=2&per_page=10`);
  expectTypeOf(getTodosPage).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(getTodosPage).returns.toEqualTypeOf<Promise<Todo[]>>();
});

test("HTTP エラーを先に扱う", async () => {
  fetchMock.mockResolvedValueOnce(new Response("本文なし", { status: 503 }));
  await expect(getTodosPage(1, 2)).rejects.toThrow("HTTP 503");
});

test("openTitles の確認", async () => {
  expectTypeOf(openTitles).toEqualTypeOf<
    (pages: readonly number[], perPage: number) => Promise<string[]>
  >();
  respond([
    { id: 1, title: "a", done: false },
    { id: 2, title: "b", done: true },
  ]);
  respond([{ id: 3, title: "c", done: false }]);
  await expect(openTitles([3, 1], 2)).resolves.toStrictEqual(["a", "c"]);
  expect(fetchMock.mock.calls.map((call) => call[0])).toStrictEqual([
    `${API}/todos?page=3&per_page=2`,
    `${API}/todos?page=1&per_page=2`,
  ]);
  await expect(openTitles([], 2)).resolves.toStrictEqual([]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["getTodosPage"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
