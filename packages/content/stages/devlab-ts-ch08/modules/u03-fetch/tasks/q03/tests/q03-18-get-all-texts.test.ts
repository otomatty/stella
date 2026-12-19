// このファイルは書き換えないでください
import source from "../src/q03-18-get-all-texts.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { getAllTexts, API, textRows } from "../src/q03-18-get-all-texts";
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
  vi.useRealTimers();
});

test("問18 getAllTexts", async () => {
  respondText("a");
  respondText("b");
  await expect(getAllTexts([`${API}/a`, `${API}/b`])).resolves.toEqual(["a", "b"]);
  expect(fetchMock.mock.calls.map((call) => call[0])).toEqual([`${API}/a`, `${API}/b`]);
  expectTypeOf(getAllTexts).returns.toEqualTypeOf<Promise<string[]>>();
});

test("取得の開始と完了を別々に確かめる", async () => {
  vi.useFakeTimers();
  const r = controlled((i) => new Response(String(i)));
  let next = 1;
  fetchMock.mockImplementation(() => r.load(next++));
  const p = getAllTexts(["a", "b"]);
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1, 2]);
  r.at(1).finish();
  r.at(0).finish();
  await expect(p).resolves.toStrictEqual(["1", "2"]);
  await expect(getAllTexts([])).resolves.toStrictEqual([]);
});

test("textRows の確認", async () => {
  expectTypeOf(textRows).toEqualTypeOf<
    (
      urls: readonly string[],
      accept: (s: string) => boolean,
    ) => Promise<{ url: string; text: string }[]>
  >();
  respondText(" A ");
  respondText(" ");
  respondText(" C ");
  await expect(textRows(["a", "b", "a"], (s) => s !== "")).resolves.toStrictEqual([
    { url: "a", text: "A" },
    { url: "a", text: "C" },
  ]);
  respondText("無効", 502);
  respondText("停止", 503);
  await expect(getAllTexts(["a", "b"])).rejects.toThrow("HTTP 502");
  await expect(textRows([], () => true)).resolves.toStrictEqual([]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["getAllTexts"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
