// このファイルは書き換えないでください
import source from "../src/q05-01-double.ts?raw";
import { bindings } from "./syntax";
import { expect, test } from "vitest";
import { double } from "../src/q05-01-double";
test("問1 double", () => {
  expect(double(4)).toBe(8);
});

test("境界と組み合わせ", () => {
  expect(double(-1.5)).toBe(-3);
  expect(double(0)).toBe(0);
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["export double"]) {
    expect(actual, key).toContain(key);
  }
});
