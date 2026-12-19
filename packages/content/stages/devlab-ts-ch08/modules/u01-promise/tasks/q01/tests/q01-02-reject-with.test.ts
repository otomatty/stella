// このファイルは書き換えないでください
import source from "../src/q01-02-reject-with.ts?raw";
import { declaration } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { rejectWith } from "../src/q01-02-reject-with";
afterEach(() => {
  vi.useRealTimers();
});

test("問2 rejectWith", async () => {
  await expect(rejectWith("失敗")).rejects.toThrow("失敗");
  expectTypeOf(rejectWith).returns.toEqualTypeOf<Promise<never>>();
});

test("境界と組み合わせ", async () => {
  await expect(rejectWith("別の理由")).rejects.toThrow("別の理由");
});

test("Promise を使って処理する", () => {
  for (const name of ["rejectWith"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
});
