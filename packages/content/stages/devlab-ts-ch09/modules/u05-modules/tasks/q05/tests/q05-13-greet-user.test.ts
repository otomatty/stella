// このファイルは書き換えないでください
import source from "../src/q05-13-greet-user.ts?raw";
import { bindings } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { greetUser, greetCounts } from "../src/q05-13-greet-user";
test("問13 greetUser", () => {
  // re-export なら、shared/q05-modules.lib の関数 greet そのものになる
  expect(greetUser.name).toBe("greet");
  expect(greetUser("佐藤")).toBe("ようこそ、佐藤さん");
});

test("greetCounts の確認", async () => {
  expectTypeOf(greetCounts).toEqualTypeOf<(names: readonly string[]) => Map<string, number>>();
  const lib = await import("../src/shared/q05-modules.lib");
  expect(greetUser).toBe(lib.default);
  expect([...greetCounts(["A", " ", " B", "A "])]).toStrictEqual([
    ["ようこそ、Aさん", 2],
    ["ようこそ、Bさん", 1],
  ]);
  expect(greetCounts([]).size).toBe(0);
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["reexport default greetUser", "import default"]) {
    expect(actual, key).toContain(key);
  }
});
