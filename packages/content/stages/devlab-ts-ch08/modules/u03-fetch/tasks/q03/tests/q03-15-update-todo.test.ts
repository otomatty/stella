// このファイルは書き換えないでください
import source from "../src/q03-15-update-todo.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { updateTodo, API, updateMany } from "../src/q03-15-update-todo";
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

test("問15 updateTodo", async () => {
  respond({});
  await expect(updateTodo(3, true)).resolves.toBe(true);
  expect(fetchMock).toHaveBeenCalledWith(`${API}/todos/3`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: '{"done":true}',
  });
  expectTypeOf(updateTodo).parameters.toEqualTypeOf<[number, boolean]>();
  expectTypeOf(updateTodo).returns.toEqualTypeOf<Promise<boolean>>();
});

test("updateMany の確認", async () => {
  expectTypeOf(updateMany).toEqualTypeOf<
    (ids: readonly number[], done: boolean) => Promise<number[]>
  >();
  respond({}, 404);
  fetchMock.mockRejectedValueOnce(new TypeError("切断"));
  respond({});
  await expect(updateMany([0, 1, 2], false)).resolves.toStrictEqual([0, 1]);
  expect(fetchMock.mock.calls[0]?.[1]?.body).toBe(JSON.stringify({ done: false }));
  await expect(updateMany([], true)).resolves.toStrictEqual([]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["updateTodo"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
