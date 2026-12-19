// このファイルは書き換えないでください
import source from "../src/q03-13-post-json.ts?raw";
import { declaration, nodes } from "./syntax";
import { controlled } from "./controlled";
import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";
import { postJson, API, postUntilError } from "../src/q03-13-post-json";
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
  vi.useRealTimers();
});

test("問13 postJson", async () => {
  respond({}, 201);
  await expect(postJson(`${API}/logs`, { level: "info" })).resolves.toBe(201);
  expect(fetchMock).toHaveBeenCalledWith(`${API}/logs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: '{"level":"info"}',
  });
  expectTypeOf(postJson).parameters.toEqualTypeOf<[string, unknown]>();
  expectTypeOf(postJson).returns.toEqualTypeOf<Promise<number>>();
});

test("境界と組み合わせ", async () => {
  respond({}, 400);
  await expect(postJson(API, [0, null])).resolves.toBe(400);
  expect(fetchMock).toHaveBeenCalledWith(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "[0,null]",
  });
});

test("postUntilError の確認", async () => {
  expectTypeOf(postUntilError).toEqualTypeOf<
    (url: string, bodies: readonly unknown[]) => Promise<{ sent: number; error: number | null }>
  >();
  const url = `${API}/log`;
  await expect(postUntilError(url, [])).resolves.toStrictEqual({ sent: 0, error: null });
  expect(fetchMock).not.toHaveBeenCalled();
  respond({}, 200);
  respond({}, 299);
  await expect(postUntilError(url, [0, false])).resolves.toStrictEqual({ sent: 2, error: null });
  expect(
    fetchMock.mock.calls.map(([path, init]) => [path, init?.method, init?.body]),
  ).toStrictEqual([
    [url, "POST", "0"],
    [url, "POST", "false"],
  ]);
  respond({}, 300);
  await expect(postUntilError(url, [{ a: 1 }, null])).resolves.toStrictEqual({
    sent: 0,
    error: 300,
  });
  expect(fetchMock).toHaveBeenCalledTimes(3);
  const err = new TypeError("切断");
  fetchMock.mockRejectedValueOnce(err);
  await expect(postUntilError(url, [null, 1])).rejects.toBe(err);
  expect(fetchMock).toHaveBeenCalledTimes(4);
});

test("応答を1件ずつ待ち、最初の失敗より先を送らない", async () => {
  vi.useFakeTimers();
  const r = controlled((id) => new Response("{}", { status: id === 2 ? 409 : 201 }));
  let next = 1;
  fetchMock.mockImplementation(() => r.load(next++));
  const p = postUntilError(API, [{ n: 1 }, { n: 2 }, { n: 3 }]);
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1]);
  r.at(0).finish();
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1, 2]);
  r.at(1).finish();
  await vi.advanceTimersByTimeAsync(0);
  expect(r.calls).toStrictEqual([1, 2]);
  await expect(p).resolves.toStrictEqual({ sent: 1, error: 409 });
  expect(fetchMock.mock.calls.map(([, init]) => init?.body)).toStrictEqual(['{"n":1}', '{"n":2}']);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["postJson"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
