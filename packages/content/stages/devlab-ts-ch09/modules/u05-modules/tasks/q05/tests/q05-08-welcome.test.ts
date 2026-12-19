// このファイルは書き換えないでください
import source from "../src/q05-08-welcome.ts?raw";
import { bindings } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { welcome, welcomeAll } from "../src/q05-08-welcome";
test("問8 welcome", () => {
  expect(welcome("山田")).toBe("ようこそ、山田さん！");
  expectTypeOf(welcome).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(welcome).returns.toEqualTypeOf<string>();
});

test("welcomeAll の確認", () => {
  expect(welcomeAll([" 海", "山", "海", " "])).toStrictEqual([
    "ようこそ、海さん！",
    "ようこそ、山さん！",
  ]);
  expect(welcomeAll([])).toStrictEqual([]);
  expectTypeOf(welcomeAll).toEqualTypeOf<(names: readonly string[]) => string[]>();
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["import default"]) {
    expect(actual, key).toContain(key);
  }
});
