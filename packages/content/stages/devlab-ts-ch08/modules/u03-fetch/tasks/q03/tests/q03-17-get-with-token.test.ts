// このファイルは書き換えないでください
import source from "../src/q03-17-get-with-token.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { getWithToken, API, firstReadable } from "../src/q03-17-get-with-token";
// 本物の通信をしないように、fetch を差し替える
const fetchMock = vi.fn<typeof fetch>();

const respondText = (text: string, status = 200) => {
  fetchMock.mockResolvedValueOnce(new Response(text, { status }));
};
beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test("問17 getWithToken", async () => {
  respondText("ひみつ");
  await expect(getWithToken(`${API}/me`, "abc")).resolves.toBe("ひみつ");
  expect(fetchMock).toHaveBeenCalledWith(`${API}/me`, { headers: { Authorization: "Bearer abc" } });
  expectTypeOf(getWithToken).parameters.toEqualTypeOf<[string, string]>();
  expectTypeOf(getWithToken).returns.toEqualTypeOf<Promise<string>>();
});

test("firstReadable の確認", async () => {
  expectTypeOf(firstReadable).toEqualTypeOf<
    (urls: readonly string[], token: string) => Promise<string | undefined>
  >();
  await expect(firstReadable([API], " ")).resolves.toBeUndefined();
  expect(fetchMock).not.toHaveBeenCalled();
  respondText("無効", 403);
  respondText("");
  await expect(firstReadable(["a", "b", "c"], " t ")).resolves.toBe("");
  expect(fetchMock).toHaveBeenCalledTimes(2);
  expect(fetchMock.mock.calls[1]?.[1]?.headers).toStrictEqual({ Authorization: "Bearer t" });
  respondText("誤り", 401);
  await expect(getWithToken(API, "x")).rejects.toThrow("HTTP 401");
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["getWithToken"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
