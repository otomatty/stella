// このファイルは書き換えないでください
import source from "../src/q04-14-assert-ok.ts?raw";
import { controlled } from "./controlled";
import { declaration } from "./syntax";
import { beforeEach, afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { assertOk, type ApiResult, firstOk, firstStatus } from "../src/q04-14-assert-ok";
const request = vi.fn<typeof fetch>();

beforeEach(() => {
  request.mockReset();
  vi.stubGlobal("fetch", request);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

test("問14 assertOk", async () => {
  await expect(assertOk(() => Promise.resolve({ ok: true, status: 200 }))).resolves.toBe(200);
  await expect(assertOk(() => Promise.resolve({ ok: false, status: 500 }))).rejects.toThrow(
    "HTTP 500",
  );
  expectTypeOf(assertOk).parameters.toEqualTypeOf<[() => Promise<ApiResult>]>();
  expectTypeOf(assertOk).returns.toEqualTypeOf<Promise<number>>();
});

test("firstOk の確認", async () => {
  expectTypeOf(firstOk).toEqualTypeOf<
    (tasks: readonly (() => Promise<ApiResult>)[]) => Promise<number | undefined>
  >();
  const seen: number[] = [];
  const task = (status: number) => (): Promise<ApiResult> => {
    seen.push(status);
    return Promise.resolve({ ok: status === 204, status });
  };
  await expect(firstOk([task(500), task(204), task(400)])).resolves.toBe(204);
  expect(seen).toStrictEqual([500, 204]);
  await expect(firstOk([])).resolves.toBeUndefined();
  await expect(firstOk([task(500)])).resolves.toBeUndefined();
});

test("非同期の実行と例外処理", () => {
  expect(declaration(source, "assertOk").async).toBe(true);
});

test("通信を順に試し、最初に成功した時点で止める", async () => {
  vi.useFakeTimers();
  const stream = controlled((status) => new Response(null, { status }));
  const urls = [404, 503, 204, 200].map((code) => `https://api.example.com/${code}`);
  request.mockImplementation((url) =>
    stream.load(Number((url instanceof Request ? url.url : String(url)).split("/").at(-1))),
  );
  const status = firstStatus(urls);
  await vi.advanceTimersByTimeAsync(0);
  expect(stream.calls).toEqual([404]);
  stream.at(0).finish();
  await vi.advanceTimersByTimeAsync(0);
  expect(stream.calls).toEqual([404, 503]);
  stream.at(1).fail(new Error("切断"));
  await vi.advanceTimersByTimeAsync(0);
  expect(stream.calls).toEqual([404, 503, 204]);
  stream.at(2).finish();
  await expect(status).resolves.toBe(204);
  expect(stream.calls).toEqual([404, 503, 204]);
  expect(
    request.mock.calls.map(([url]) => (url instanceof Request ? url.url : String(url))),
  ).toEqual(urls.slice(0, 3));
  await expect(firstStatus([])).resolves.toBeUndefined();
  request.mockResolvedValueOnce(new Response(null, { status: 300 }));
  await expect(firstStatus(["https://api.example.com/b"])).resolves.toBeUndefined();
  expectTypeOf(firstStatus).toEqualTypeOf<
    (urls: readonly string[]) => Promise<number | undefined>
  >();
});
