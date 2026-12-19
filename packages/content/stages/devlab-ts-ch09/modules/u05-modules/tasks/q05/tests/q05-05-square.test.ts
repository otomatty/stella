// このファイルは書き換えないでください
import source from "../src/q05-05-square.ts?raw";
import { bindings } from "./syntax";
import { expect, test } from "vitest";
import { square } from "../src/q05-05-square";
test("問5 square", () => {
  expect(square(3)).toBe(9);
});

test("境界と組み合わせ", () => {
  expect(square(-2)).toBe(4);
  expect(square(0)).toBe(0);
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["local internalSquare square"]) {
    expect(actual, key).toContain(key);
  }
});
