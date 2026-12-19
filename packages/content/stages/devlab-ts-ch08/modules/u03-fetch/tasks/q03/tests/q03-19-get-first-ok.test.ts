// このファイルは書き換えないでください
import source from "../src/q03-19-get-first-ok.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { getFirstOk, API, mirrorTexts } from "../src/q03-19-get-first-ok";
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

test("問19 getFirstOk", async () => {
  respondText("", 404);
  respondText("b");
  await expect(getFirstOk([`${API}/a`, `${API}/b`, `${API}/c`])).resolves.toBe("b");
  expect(fetchMock).toHaveBeenCalledTimes(2);
  respondText("", 500);
  await expect(getFirstOk([`${API}/a`])).rejects.toThrow("取得できませんでした");
  expectTypeOf(getFirstOk).returns.toEqualTypeOf<Promise<string>>();
});

test("mirrorTexts の確認", async () => {
  expectTypeOf(mirrorTexts).toEqualTypeOf<
    (groups: readonly (readonly string[])[]) => Promise<(string | undefined)[]>
  >();
  fetchMock.mockRejectedValueOnce(new Error("切断"));
  respondText("B");
  respondText("A");
  await expect(mirrorTexts([["a", "a2", "a3"], ["b"], []])).resolves.toStrictEqual([
    "A",
    "B",
    undefined,
  ]);
  expect(fetchMock.mock.calls.map((x) => x[0])).toStrictEqual(["a", "b", "a2"]);
  await expect(getFirstOk([])).rejects.toThrow("取得できませんでした");
  await expect(mirrorTexts([])).resolves.toStrictEqual([]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["getFirstOk"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
