// このファイルは書き換えないでください
import source from "../src/q03-06-get-user.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { getUser, API, type User } from "../src/q03-06-get-user";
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

test("問6 getUser", async () => {
  respond({ id: 1, name: "山田" });
  await expect(getUser(1)).resolves.toEqual({ id: 1, name: "山田" });
  expect(fetchMock).toHaveBeenCalledWith(`${API}/users/1`);
  respond({ id: 1 });
  await expect(getUser(1)).rejects.toThrow("ユーザーの形が違います");
  respond({}, 404);
  await expect(getUser(1)).rejects.toThrow("HTTP 404");
  expectTypeOf(getUser).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(getUser).returns.toEqualTypeOf<Promise<User>>();
});

test("境界と組み合わせ", async () => {
  respond({ id: 0, name: "" });
  await expect(getUser(0)).resolves.toStrictEqual({ id: 0, name: "" });
  respond({ id: "1", name: "a" });
  await expect(getUser(1)).rejects.toThrow("ユーザーの形が違います");
  respond(null, 502);
  await expect(getUser(1)).rejects.toThrow("HTTP 502");
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["getUser"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
