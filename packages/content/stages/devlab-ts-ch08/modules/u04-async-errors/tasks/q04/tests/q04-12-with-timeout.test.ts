// このファイルは書き換えないでください
import source from "../src/q04-12-with-timeout.ts?raw";
import { declaration } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { wait, withTimeout, type Task } from "../src/q04-12-with-timeout";
afterEach(() => {
  vi.useRealTimers();
});

test("問12 withTimeout", async () => {
  vi.useFakeTimers();
  const slow = async () => {
    await wait(200);
    return 1;
  };
  const quick = async () => {
    await wait(50);
    return 2;
  };
  const ok = withTimeout(quick, 100);
  await vi.advanceTimersByTimeAsync(50);
  await expect(ok).resolves.toBe(2);
  const ng = withTimeout(slow, 100);
  const check = expect(ng).rejects.toThrow("タイムアウトしました");
  await vi.advanceTimersByTimeAsync(100);
  await check;
  expectTypeOf(withTimeout).parameters.toEqualTypeOf<[Task, number]>();
  expectTypeOf(withTimeout).returns.toEqualTypeOf<Promise<number>>();
});

test("境界と組み合わせ", async () => {
  vi.useFakeTimers();
  await expect(withTimeout(() => Promise.resolve(0), 100)).resolves.toBe(0);
  await expect(withTimeout(() => Promise.reject(new Error("先に失敗")), 100)).rejects.toThrow(
    "先に失敗",
  );
  expect(vi.getTimerCount()).toBe(0);
});

test("非同期の実行と例外処理", () => {
  expect(declaration(source, "withTimeout").async).toBe(true);
});
