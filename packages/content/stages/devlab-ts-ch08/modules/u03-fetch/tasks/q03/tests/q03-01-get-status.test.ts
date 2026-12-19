// このファイルは書き換えないでください
import source from "../src/q03-01-get-status.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { getStatus, API } from "../src/q03-01-get-status";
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

test("問1 getStatus", async () => {
  respond({}, 404);
  await expect(getStatus(`${API}/a`)).resolves.toBe(404);
  expect(fetchMock).toHaveBeenCalledWith(`${API}/a`);
  expectTypeOf(getStatus).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(getStatus).returns.toEqualTypeOf<Promise<number>>();
});

test("境界と組み合わせ", async () => {
  respond({}, 503);
  await expect(getStatus(API)).resolves.toBe(503);
  fetchMock.mockRejectedValueOnce(new Error("切断"));
  await expect(getStatus(API)).rejects.toThrow("切断");
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["getStatus"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
