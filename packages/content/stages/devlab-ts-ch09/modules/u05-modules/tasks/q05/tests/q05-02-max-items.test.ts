// このファイルは書き換えないでください
import source from "../src/q05-02-max-items.ts?raw";
import { bindings } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { MAX_ITEMS } from "../src/q05-02-max-items";
test("問2 MAX_ITEMS", () => {
  expect(MAX_ITEMS).toBe(10);
});

test("境界と組み合わせ", () => {
  expectTypeOf<typeof MAX_ITEMS>().toEqualTypeOf<10>();
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["export MAX_ITEMS"]) {
    expect(actual, key).toContain(key);
  }
});
