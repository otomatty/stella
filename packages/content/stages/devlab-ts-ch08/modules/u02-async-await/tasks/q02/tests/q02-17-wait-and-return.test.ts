// このファイルは書き換えないでください
import source from "../src/q02-17-wait-and-return.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { waitAndReturn, delayedLines } from "../src/q02-17-wait-and-return";
afterEach(() => {
  vi.useRealTimers();
});

test("問17 waitAndReturn", async () => {
  vi.useFakeTimers();
  let result: string | undefined;
  void waitAndReturn(100, "a").then((value) => {
    result = value;
  });
  await vi.advanceTimersByTimeAsync(99);
  expect(result).toBeUndefined();
  await vi.advanceTimersByTimeAsync(1);
  expect(result).toBe("a");
  expectTypeOf(waitAndReturn).parameters.toEqualTypeOf<[number, string]>();
  expectTypeOf(waitAndReturn).returns.toEqualTypeOf<Promise<string>>();
});

test("delayedLines の確認", async () => {
  expectTypeOf(delayedLines).toEqualTypeOf<
    (rows: readonly [number, string][], publish: (text: string) => void) => Promise<string[]>
  >();
  vi.useFakeTimers();
  const log: string[] = [];
  const p = delayedLines(
    [
      [5, " a "],
      [2, " "],
      [3, "b"],
    ],
    (s) => {
      log.push(s);
    },
  );
  await vi.advanceTimersByTimeAsync(4);
  expect(log).toStrictEqual([]);
  await vi.advanceTimersByTimeAsync(5);
  expect(log).toStrictEqual(["a"]);
  await vi.advanceTimersByTimeAsync(1);
  await expect(p).resolves.toStrictEqual(["a", "b"]);
  expect(log).toStrictEqual(["a", "b"]);
  await expect(
    delayedLines([], (s) => {
      log.push(s);
    }),
  ).resolves.toStrictEqual([]);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["waitAndReturn"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
