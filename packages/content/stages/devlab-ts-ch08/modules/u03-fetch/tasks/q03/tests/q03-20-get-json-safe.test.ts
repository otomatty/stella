// このファイルは書き換えないでください
import source from "../src/q03-20-get-json-safe.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { getJsonSafe, API, loadValid } from "../src/q03-20-get-json-safe";
// 本物の通信をしないように、fetch を差し替える
const fetchMock = vi.fn<typeof fetch>();

const respond = (body: unknown, status = 200) => {
  fetchMock.mockResolvedValueOnce(new Response(JSON.stringify(body), { status }));
};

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

test("問20 getJsonSafe", async () => {
  respond({ a: 1 });
  await expect(getJsonSafe(`${API}/a`)).resolves.toEqual({ a: 1 });
  fetchMock.mockRejectedValueOnce(new TypeError("Failed to fetch"));
  await expect(getJsonSafe(`${API}/a`)).resolves.toBeUndefined();
  respond({}, 500);
  await expect(getJsonSafe(`${API}/a`)).resolves.toBeUndefined();
  respondText("JSON ではない");
  await expect(getJsonSafe(`${API}/a`)).resolves.toBeUndefined();
  expectTypeOf(getJsonSafe).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(getJsonSafe).returns.toEqualTypeOf<Promise<unknown>>();
});

test("loadValid の確認", async () => {
  respond(0);
  respond("0");
  respond({}, 404);
  respondText("壊れた JSON");
  fetchMock.mockRejectedValueOnce(new TypeError("切断"));
  respond(3);
  const nums = loadValid(["a", "b", "c", "d", "e", "a"], (x): x is number => typeof x === "number");
  expectTypeOf(nums).toEqualTypeOf<
    Promise<{ rows: { url: string; value: number }[]; failed: number[] }>
  >();
  await expect(nums).resolves.toStrictEqual({
    rows: [
      { url: "a", value: 0 },
      { url: "a", value: 3 },
    ],
    failed: [1, 2, 3, 4],
  });
  respond(null);
  respond(false);
  await expect(
    loadValid(["x", "y"], (x): x is boolean | null => typeof x === "boolean" || x === null),
  ).resolves.toStrictEqual({
    rows: [
      { url: "x", value: null },
      { url: "y", value: false },
    ],
    failed: [],
  });
  await expect(loadValid([], (x): x is string => typeof x === "string")).resolves.toStrictEqual({
    rows: [],
    failed: [],
  });
});

test("取得の開始と完了を別々に確かめる", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => new Response(JSON.stringify(id)));
  let next = 1;
  fetchMock.mockImplementation(() => r.load(next++));
  const p = loadValid(["a", "b"], (x): x is number => typeof x === "number");
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1, 2]);
  r.at(1).finish();
  r.at(0).fail(new TypeError("失敗"));
  await expect(p).resolves.toStrictEqual({ rows: [{ url: "b", value: 2 }], failed: [0] });
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["getJsonSafe"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
