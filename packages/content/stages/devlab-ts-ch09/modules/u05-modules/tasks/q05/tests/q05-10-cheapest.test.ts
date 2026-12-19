// このファイルは書き換えないでください
import source from "../src/q05-10-cheapest.ts?raw";
import { bindings } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { cheapest } from "../src/q05-10-cheapest";
test("問10 cheapest", () => {
  const items = [
    { name: "a", price: 300 },
    { name: "b", price: 100 },
    { name: "c", price: 100 },
  ];
  expect(cheapest(items)?.name).toBe("b");
  expect(cheapest([])).toBeUndefined();
  expectTypeOf(cheapest).parameter(0).toEqualTypeOf<readonly { name: string; price: number }[]>();
  expectTypeOf(cheapest).returns.toEqualTypeOf<{ name: string; price: number } | undefined>();
});

test("境界と組み合わせ", () => {
  const a = { name: "A", price: 0 };
  const b = { name: "B", price: 0 };
  expect(cheapest(Object.freeze([a, b]))).toBe(a);
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["import type Product"]) {
    expect(actual, key).toContain(key);
  }
});
