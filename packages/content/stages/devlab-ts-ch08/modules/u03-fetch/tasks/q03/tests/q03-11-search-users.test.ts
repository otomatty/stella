// このファイルは書き換えないでください
import source from "../src/q03-11-search-users.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { searchUsers, API, type User, searchNames } from "../src/q03-11-search-users";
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

test("問11 searchUsers", async () => {
  respond([{ id: 1, name: "山田" }]);
  await expect(searchUsers("山田 太郎")).resolves.toEqual([{ id: 1, name: "山田" }]);
  expect(fetchMock).toHaveBeenCalledWith(`${API}/users?q=%E5%B1%B1%E7%94%B0%20%E5%A4%AA%E9%83%8E`);
  expectTypeOf(searchUsers).returns.toEqualTypeOf<Promise<User[]>>();
});

test("HTTP エラーを先に扱う", async () => {
  fetchMock.mockResolvedValueOnce(new Response("本文なし", { status: 503 }));
  await expect(searchUsers("x")).rejects.toThrow("HTTP 503");
});

test("searchNames の確認", async () => {
  expectTypeOf(searchNames).toEqualTypeOf<(keyword: string) => Promise<string[]>>();
  await expect(searchNames(" ")).resolves.toStrictEqual([]);
  expect(fetchMock).not.toHaveBeenCalled();
  respond([
    { id: 1, name: "a" },
    { id: 2, name: "b" },
    { id: 3, name: "a" },
  ]);
  await expect(searchNames(" x&y+? ")).resolves.toStrictEqual(["a", "b"]);
  expect(fetchMock).toHaveBeenCalledWith(`${API}/users?q=x%26y%2B%3F`);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["searchUsers"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
