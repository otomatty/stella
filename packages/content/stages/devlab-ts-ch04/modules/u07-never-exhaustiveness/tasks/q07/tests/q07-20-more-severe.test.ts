// このファイルは書き換えないでください
import source from "../src/q07-20-more-severe.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import {
  moreSevere,
  type LogLevel,
  assertNever,
  levelRank,
  worstLog,
} from "../src/q07-20-more-severe";
test("問20 moreSevere", () => {
  expect(moreSevere("info", "error")).toBe("error");
  expect(moreSevere("warn", "debug")).toBe("warn");
  expect(moreSevere("info", "info")).toBe("info");
  expectTypeOf(moreSevere).parameters.toEqualTypeOf<[LogLevel, LogLevel]>();
  expectTypeOf(moreSevere).returns.toEqualTypeOf<LogLevel>();
});

test("4段階の網羅性", () => {
  expectTypeOf(assertNever).toEqualTypeOf<(value: never) => never>();
  expectTypeOf(levelRank).toEqualTypeOf<(level: LogLevel) => number>();
  expect(levelRank("debug")).toBe(0);
  expect(levelRank("info")).toBe(1);
  expect(levelRank("warn")).toBe(2);
  expect(levelRank("error")).toBe(3);
});

test("worstLog の確認", () => {
  expect(worstLog([null, " info ", "WARN", "warn"])).toStrictEqual({ level: "warn", index: 2 });
  expect(worstLog(["debug", 0, "error", "warn"])).toStrictEqual({ level: "error", index: 2 });
  expect(worstLog([false, 2])).toBe(null);
  expect(() => worstLog(["error", "fatal"])).toThrow("不明なレベル");
  expectTypeOf(worstLog).toEqualTypeOf<
    (entries: readonly unknown[]) => { level: LogLevel; index: number } | null
  >();
});

test("default で処理し忘れを検査する", () => {
  for (const name of ["levelRank"]) {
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
