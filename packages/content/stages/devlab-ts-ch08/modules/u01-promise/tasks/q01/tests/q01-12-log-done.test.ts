// このファイルは書き換えないでください
import source from "../src/q01-12-log-done.ts?raw";
import { declaration, invoked } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { logDone, checkedDouble } from "../src/q01-12-log-done";
afterEach(() => {
  vi.useRealTimers();
});

test("問12 logDone", async () => {
  const log: string[] = [];
  await expect(logDone(Promise.resolve(3), log)).resolves.toBe(3);
  await expect(logDone(Promise.reject(new Error("x")), log)).rejects.toThrow("x");
  expect(log).toEqual(["done", "done"]);
  expectTypeOf(logDone).returns.toEqualTypeOf<Promise<number>>();
});

test("checkedDouble の確認", async () => {
  expectTypeOf(checkedDouble).toEqualTypeOf<
    (p: Promise<number>, log: string[]) => Promise<number>
  >();
  const log: string[] = [];
  const err = new Error("中断");
  await expect(checkedDouble(Promise.resolve(0), log)).resolves.toBe(0);
  await expect(checkedDouble(Promise.resolve(-1), log)).rejects.toThrow("負の値");
  await expect(checkedDouble(Promise.reject(err), log)).rejects.toBe(err);
  expect(log).toStrictEqual(["done", "失敗", "done", "失敗", "done"]);
});

test("Promise を使って処理する", () => {
  for (const name of ["logDone", "checkedDouble"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
  expect(invoked(source, "logDone", "finally")).toBe(true);
});
