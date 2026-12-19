// このファイルは書き換えないでください
import source from "../src/q01-04-wait-value.ts?raw";
import { declaration, invoked } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { waitValue } from "../src/q01-04-wait-value";
afterEach(() => {
  vi.useRealTimers();
});

test("問4 waitValue", async () => {
  vi.useFakeTimers();
  let result: string | undefined;
  void waitValue("a", 50).then((value) => {
    result = value;
  });
  await vi.advanceTimersByTimeAsync(49);
  expect(result).toBeUndefined();
  await vi.advanceTimersByTimeAsync(1);
  expect(result).toBe("a");
  expectTypeOf(waitValue).parameters.toEqualTypeOf<[string, number]>();
  expectTypeOf(waitValue).returns.toEqualTypeOf<Promise<string>>();
});

test("境界と組み合わせ", async () => {
  vi.useFakeTimers();
  const p = waitValue("", 7);
  await vi.advanceTimersByTimeAsync(7);
  await expect(p).resolves.toBe("");
});

test("Promise を使って処理する", () => {
  for (const name of ["waitValue"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
  expect(invoked(source, "waitValue", "setTimeout")).toBe(true);
});
