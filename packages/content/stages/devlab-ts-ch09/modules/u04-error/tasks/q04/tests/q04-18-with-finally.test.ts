// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { withFinally, runLogged } from "../src/q04-18-with-finally";
test("問18 withFinally", () => {
  const log: string[] = [];
  expect(withFinally(() => 1, log)).toBe(1);
  expect(() =>
    withFinally(() => {
      throw new Error("x");
    }, log),
  ).toThrow("x");
  expect(log).toEqual(["終了", "終了"]);
  expectTypeOf(withFinally).parameters.toEqualTypeOf<[() => number, string[]]>();
  expectTypeOf(withFinally).returns.toEqualTypeOf<number>();
});

test("runLogged の確認", () => {
  expectTypeOf(runLogged).toEqualTypeOf<
    (keys: readonly string[], fn: (key: string) => number, log: string[]) => Map<string, number>
  >();
  const log: string[] = [];
  const err = new Error("失敗");
  expect(() =>
    runLogged(
      ["a", "a", "b", "c"],
      (k) => {
        if (k === "b") {
          throw err;
        }
        return 1;
      },
      log,
    ),
  ).toThrow(err);
  expect(log).toStrictEqual(["開始 a", "終了", "開始 b", "終了"]);
  expect([...runLogged(["", "z", "z"], (k) => k.length, [])]).toStrictEqual([
    ["", 0],
    ["z", 1],
  ]);
  expect(runLogged([], () => 1, []).size).toBe(0);
});
