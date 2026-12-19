// このファイルは書き換えないでください
import source from "../src/q03-08-get-users.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { getUsers, API, type User } from "../src/q03-08-get-users";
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

test("問8 getUsers", async () => {
  respond([{ id: 1, name: "山田" }]);
  await expect(getUsers()).resolves.toEqual([{ id: 1, name: "山田" }]);
  expect(fetchMock).toHaveBeenCalledWith(`${API}/users`);
  respond({ id: 1, name: "山田" });
  await expect(getUsers()).rejects.toThrow("ユーザーの形が違います");
  respond([{ id: 1, name: "山田" }, { id: 2 }]);
  await expect(getUsers()).rejects.toThrow("ユーザーの形が違います");
  expectTypeOf(getUsers).returns.toEqualTypeOf<Promise<User[]>>();
});

test("HTTP エラーを先に扱う", async () => {
  fetchMock.mockResolvedValueOnce(new Response("本文なし", { status: 503 }));
  await expect(getUsers()).rejects.toThrow("HTTP 503");
});

test("境界と組み合わせ", async () => {
  respond([{ id: 0, name: "" }, null]);
  await expect(getUsers()).rejects.toThrow("ユーザーの形が違います");
  respond([]);
  await expect(getUsers()).resolves.toStrictEqual([]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["getUsers"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
