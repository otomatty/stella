// このファイルは書き換えないでください
import source from "../src/q03-05-get-json-or-throw.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { getJsonOrThrow, API } from "../src/q03-05-get-json-or-throw";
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

test("問5 getJsonOrThrow", async () => {
  respond({ a: 1 });
  await expect(getJsonOrThrow(`${API}/a`)).resolves.toEqual({ a: 1 });
  respond({}, 404);
  await expect(getJsonOrThrow(`${API}/a`)).rejects.toThrow("HTTP 404");
  expectTypeOf(getJsonOrThrow).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(getJsonOrThrow).returns.toEqualTypeOf<Promise<unknown>>();
});

test("境界と組み合わせ", async () => {
  fetchMock.mockResolvedValueOnce(new Response("壊れた本文", { status: 503 }));
  await expect(getJsonOrThrow(API)).rejects.toThrow("HTTP 503");
  respond(0);
  await expect(getJsonOrThrow(API)).resolves.toBe(0);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["getJsonOrThrow"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
