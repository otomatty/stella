// このファイルは書き換えないでください
import source from "../src/q03-03-get-text.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { getText, API } from "../src/q03-03-get-text";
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

test("問3 getText", async () => {
  respondText("こんにちは");
  await expect(getText(`${API}/hello`)).resolves.toBe("こんにちは");
  expect(fetchMock).toHaveBeenCalledWith(`${API}/hello`);
  expectTypeOf(getText).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(getText).returns.toEqualTypeOf<Promise<string>>();
});

test("境界と組み合わせ", async () => {
  respondText("");
  await expect(getText(API)).resolves.toBe("");
  respondText("本文");
  await expect(getText(API)).resolves.toBe("本文");
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["getText"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
