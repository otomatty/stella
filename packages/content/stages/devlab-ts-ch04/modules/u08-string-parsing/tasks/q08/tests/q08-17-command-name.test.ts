// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { commandName, commandKind, countCommands } from "../src/q08-17-command-name";
test("問17 commandName", () => {
  expect(commandName("  ADD 1 2")).toBe("add");
  expect(commandName("help")).toBe("help");
  expect(() => commandName("   ")).toThrow("コマンドがありません");
  expectTypeOf(commandName).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(commandName).returns.toEqualTypeOf<string>();
});

test("commandKind の確認", () => {
  expect(commandKind("  ADD 1 2")).toBe("計算");
  expect(commandKind("Status")).toBe("照会");
  expect(commandKind("division")).toBe("不明");
  expect(() => commandKind("  ")).toThrow(Error);
  expectTypeOf(commandKind).toEqualTypeOf<(line: string) => "計算" | "照会" | "不明">();
});

test("countCommands の確認", () => {
  expect(countCommands([" HELP ", " ", "ADD 1 2", "?"])).toStrictEqual({
    calc: 1,
    query: 1,
    invalid: 2,
  });
  expect(countCommands(["", "sub", "div"])).toStrictEqual({ calc: 2, query: 0, invalid: 1 });
  expect(countCommands([])).toStrictEqual({ calc: 0, query: 0, invalid: 0 });
  expectTypeOf(countCommands).toEqualTypeOf<
    (lines: readonly string[]) => { calc: number; query: number; invalid: number }
  >();
});
