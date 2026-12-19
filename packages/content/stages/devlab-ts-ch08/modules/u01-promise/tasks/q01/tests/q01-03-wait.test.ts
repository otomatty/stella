// このファイルは書き換えないでください
import source from "../src/q01-03-wait.ts?raw";
import { declaration, invoked } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { wait } from "../src/q01-03-wait";
afterEach(() => {
  vi.useRealTimers();
});

test("問3 wait", async () => {
  vi.useFakeTimers();
  let done = false;
  void wait(100).then(() => {
    done = true;
  });
  await vi.advanceTimersByTimeAsync(99);
  expect(done).toBe(false);
  await vi.advanceTimersByTimeAsync(1);
  expect(done).toBe(true);
  expectTypeOf(wait).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(wait).returns.toEqualTypeOf<Promise<void>>();
});

test("境界と組み合わせ", async () => {
  vi.useFakeTimers();
  const p = wait(0);
  expect(vi.getTimerCount()).toBe(1);
  await vi.advanceTimersByTimeAsync(0);
  await expect(p).resolves.toBeUndefined();
});

test("Promise を使って処理する", () => {
  for (const name of ["wait"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
  expect(invoked(source, "wait", "setTimeout")).toBe(true);
});
