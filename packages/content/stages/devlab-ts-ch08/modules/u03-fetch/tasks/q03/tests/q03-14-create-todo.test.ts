// このファイルは書き換えないでください
import source from "../src/q03-14-create-todo.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { createTodo, API, type Todo, createTodos } from "../src/q03-14-create-todo";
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

test("問14 createTodo", async () => {
  respond({ id: 5, title: "買い物", done: false }, 201);
  await expect(createTodo("買い物")).resolves.toEqual({ id: 5, title: "買い物", done: false });
  expect(fetchMock).toHaveBeenCalledWith(`${API}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: '{"title":"買い物","done":false}',
  });
  respond({ message: "title が空です" }, 400);
  await expect(createTodo("")).rejects.toThrow("HTTP 400");
  respond({ id: 5 }, 201);
  await expect(createTodo("a")).rejects.toThrow("TODO の形が違います");
  expectTypeOf(createTodo).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(createTodo).returns.toEqualTypeOf<Promise<Todo>>();
});

test("createTodos の確認", async () => {
  expectTypeOf(createTodos).toEqualTypeOf<(titles: readonly string[]) => Promise<number[]>>();
  respond({ id: 1, title: "a", done: false }, 201);
  respond({ id: 2, title: "b", done: true }, 201);
  await expect(createTodos([" a ", "  ", "b"])).resolves.toStrictEqual([1, 2]);
  expect(fetchMock.mock.calls[0]?.[1]?.body).toBe(JSON.stringify({ title: "a", done: false }));
  respond({}, 422);
  await expect(createTodos(["c", "d"])).rejects.toThrow("HTTP 422");
  expect(fetchMock).toHaveBeenCalledTimes(3);
  await expect(createTodos([])).resolves.toStrictEqual([]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["createTodo"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
