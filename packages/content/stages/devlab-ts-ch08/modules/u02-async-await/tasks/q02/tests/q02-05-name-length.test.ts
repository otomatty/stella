// このファイルは書き換えないでください
import source from "../src/q02-05-name-length.ts?raw";
import { isAsyncArrow } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { nameLength } from "../src/q02-05-name-length";
afterEach(() => {
  vi.useRealTimers();
});

test("問5 nameLength", async () => {
  await expect(nameLength(1)).resolves.toBe(2);
  expectTypeOf(nameLength).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(nameLength).returns.toEqualTypeOf<Promise<number>>();
});

test("境界と組み合わせ", async () => {
  await expect(nameLength(4)).resolves.toBe(2);
  await expect(nameLength(0)).rejects.toThrow("ユーザー 0 はいません");
});

test("async のアロー関数を使う", () => {
  expect(isAsyncArrow(source, "nameLength")).toBe(true);
});
