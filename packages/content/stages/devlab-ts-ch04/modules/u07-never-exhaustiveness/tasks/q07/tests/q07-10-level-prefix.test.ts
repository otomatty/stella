// このファイルは書き換えないでください
import source from "../src/q07-10-level-prefix.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { levelPrefix, type LogLevel, logText } from "../src/q07-10-level-prefix";
test("問10 levelPrefix", () => {
  expect(levelPrefix("debug")).toBe("[DEBUG]");
  expect(levelPrefix("info")).toBe("[INFO]");
  expect(levelPrefix("error")).toBe("[ERROR]");
  expectTypeOf(levelPrefix).parameters.toEqualTypeOf<[LogLevel]>();
  expectTypeOf(levelPrefix).returns.toEqualTypeOf<string>();
});

test("logText の確認", () => {
  expect(logText("warn", " 注意 ")).toBe("[WARN] 注意");
  expect(logText("info", " ")).toBe("[INFO]");
  expectTypeOf(logText).toEqualTypeOf<(level: LogLevel, message: string) => string>();
});

test("default で処理し忘れを検査する", () => {
  for (const name of ["levelPrefix"]) {
    const fn = declaration(source, name);
    const choices = nodes(fn.body, "SwitchStatement");
    const exhaustive = choices.some((s) => {
      const targets = nodes(s.discriminant, "Identifier").map((i) => i.name);
      return nodes(s.cases, "SwitchCase").some(
        (c) =>
          c.test === null &&
          nodes(c.consequent, "CallExpression").some((call) => {
            const args: readonly unknown[] = Array.isArray(call.arguments) ? call.arguments : [];
            const arg = args[0];
            return (
              nodes(call.callee, "Identifier").some(
                (callee) => callee === call.callee && callee.name === "assertNever",
              ) &&
              args.length === 1 &&
              nodes(arg, "Identifier").some((id) => id === arg && targets.includes(id.name))
            );
          }),
      );
    });
    expect(exhaustive, name).toBe(true);
  }
});
