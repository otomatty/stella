// このファイルは書き換えないでください
import source from "../src/q01-01-resolve-with.ts?raw";
import { declaration } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { resolveWith } from "../src/q01-01-resolve-with";
afterEach(() => {
  vi.useRealTimers();
});

test("問1 resolveWith", async () => {
  await expect(resolveWith("a")).resolves.toBe("a");
  expectTypeOf(resolveWith).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(resolveWith).returns.toEqualTypeOf<Promise<string>>();
});

test("境界と組み合わせ", async () => {
  await expect(resolveWith("")).resolves.toBe("");
  await expect(resolveWith("0")).resolves.toBe("0");
});

test("Promise を使って処理する", () => {
  for (const name of ["resolveWith"]) {
    expect(declaration(source, name).async, name).toBe(false);
  }
});
