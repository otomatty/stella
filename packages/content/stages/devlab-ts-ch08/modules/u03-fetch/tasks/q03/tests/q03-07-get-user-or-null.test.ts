// このファイルは書き換えないでください
import source from "../src/q03-07-get-user-or-null.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { getUserOrNull, API, type User } from "../src/q03-07-get-user-or-null";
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

test("問7 getUserOrNull", async () => {
  respond({}, 404);
  await expect(getUserOrNull(9)).resolves.toBeNull();
  expect(fetchMock).toHaveBeenCalledWith(`${API}/users/9`);
  respond({ id: 2, name: "佐藤" });
  await expect(getUserOrNull(2)).resolves.toEqual({ id: 2, name: "佐藤" });
  respond({}, 500);
  await expect(getUserOrNull(2)).rejects.toThrow("HTTP 500");
  expectTypeOf(getUserOrNull).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(getUserOrNull).returns.toEqualTypeOf<Promise<User | null>>();
});

test("境界と組み合わせ", async () => {
  respond(null, 404);
  await expect(getUserOrNull(3)).resolves.toBeNull();
  respond({ id: 1, name: "a" }, 401);
  await expect(getUserOrNull(1)).rejects.toThrow("HTTP 401");
  respond({ id: 1, name: 4 });
  await expect(getUserOrNull(1)).rejects.toThrow("ユーザーの形が違います");
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["getUserOrNull"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
