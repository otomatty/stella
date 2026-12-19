// このファイルは書き換えないでください
import source from "../src/q05-04-add.ts?raw";
import { bindings } from "./syntax";
import { expect, test } from "vitest";
import { add, sub } from "../src/q05-04-add";
test("問4 add", () => {
  expect(add(1, 2)).toBe(3);
  expect(sub(5, 3)).toBe(2);
});

test("境界と組み合わせ", () => {
  expect(sub(1, 4)).toBe(-3);
  expect(sub(1, 1)).toBe(0);
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["local add add", "local sub sub", "combined add sub"]) {
    expect(actual, key).toContain(key);
  }
});
