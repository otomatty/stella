// このファイルは書き換えないでください
import source from "../src/q05-16-farewell.ts?raw";
import { bindings } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import farewell from "../src/q05-16-farewell";
test("問16 farewell", () => {
  expect(farewell("山田")).toBe("さようなら、山田さん");
});

import { visitors } from "../src/q05-16-farewell";

test("visitors の確認", () => {
  expectTypeOf(visitors).toEqualTypeOf<
    (names: readonly string[], leaving: ReadonlySet<string>) => Map<string, string>
  >();
  expect([...visitors(["海", "空", "海"], new Set(["海"]))]).toStrictEqual([
    ["海", "さようなら、海さん"],
    ["空", "ようこそ、空さん"],
  ]);
  expect(visitors([], new Set()).size).toBe(0);
  expect(farewell("空")).toBe("さようなら、空さん");
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["default farewell", "import default"]) {
    expect(actual, key).toContain(key);
  }
});
