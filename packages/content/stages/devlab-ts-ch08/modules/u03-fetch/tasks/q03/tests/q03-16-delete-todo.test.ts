// このファイルは書き換えないでください
import source from "../src/q03-16-delete-todo.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { deleteTodo, API, deleteUnique } from "../src/q03-16-delete-todo";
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

test("問16 deleteTodo", async () => {
  respond({});
  await expect(deleteTodo(3)).resolves.toBe(true);
  expect(fetchMock).toHaveBeenCalledWith(`${API}/todos/3`, { method: "DELETE" });
  respond({}, 404);
  await expect(deleteTodo(9)).resolves.toBe(false);
  expectTypeOf(deleteTodo).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(deleteTodo).returns.toEqualTypeOf<Promise<boolean>>();
});

test("deleteUnique の確認", async () => {
  expectTypeOf(deleteUnique).toEqualTypeOf<
    (ids: readonly number[]) => Promise<{ deleted: number[]; failed: number[] }>
  >();
  respond({});
  respond({}, 403);
  fetchMock.mockRejectedValueOnce(new TypeError("切断"));
  respond({});
  await expect(deleteUnique([4, 0, 4, 2, 1])).resolves.toStrictEqual({
    deleted: [4, 1],
    failed: [0, 2],
  });
  expect(fetchMock.mock.calls.map((x) => x[0])).toStrictEqual(
    [4, 0, 2, 1].map((i) => `${API}/todos/${i}`),
  );
  await expect(deleteUnique([])).resolves.toStrictEqual({ deleted: [], failed: [] });
  respond({}, 404);
  await expect(deleteTodo(5)).resolves.toBe(false);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["deleteTodo"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
