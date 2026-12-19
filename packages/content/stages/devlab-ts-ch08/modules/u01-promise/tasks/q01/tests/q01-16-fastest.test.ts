// このファイルは書き換えないでください
import source from "../src/q01-16-fastest.ts?raw";
import { declaration, invoked } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { fastest, firstOr } from "../src/q01-16-fastest";
// ms ミリ秒後に value で解決する Promise
const later = <T>(value: T, ms: number) =>
  new Promise<T>((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, ms);
  });
afterEach(() => {
  vi.useRealTimers();
});

test("問16 fastest", async () => {
  await expect(fastest([later("遅い", 50), later("速い", 5)])).resolves.toBe("速い");
  expectTypeOf(fastest).returns.toEqualTypeOf<Promise<string>>();
});

test("firstOr の確認", async () => {
  expectTypeOf(firstOr).toEqualTypeOf<
    (promises: Promise<string>[], fallback: string, log: string[]) => Promise<string>
  >();
  const log: string[] = [];
  const late = new Promise<string>(() => undefined);
  await expect(firstOr([late, Promise.resolve(" 速い ")], "代", log)).resolves.toBe("速い");
  await expect(firstOr([Promise.reject(new Error("x")), late], "代", log)).resolves.toBe("代");
  await expect(firstOr([], "未指定", log)).resolves.toBe("未指定");
  expect(log).toStrictEqual(["終了", "終了", "終了"]);
  await expect(fastest([Promise.reject(new Error("先")), late])).rejects.toThrow("先");
});

test("Promise を使って処理する", () => {
  for (const name of ["fastest", "firstOr"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
  expect(invoked(source, "fastest", "race")).toBe(true);
});
