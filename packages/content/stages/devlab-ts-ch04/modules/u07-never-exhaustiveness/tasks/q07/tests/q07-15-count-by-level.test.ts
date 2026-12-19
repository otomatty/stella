// このファイルは書き換えないでください
import source from "../src/q07-15-count-by-level.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { countByLevel, type LogLevel } from "../src/q07-15-count-by-level";
test("問15 countByLevel", () => {
  expect(countByLevel(["info", "warn", "info"])).toEqual({ debug: 0, info: 2, warn: 1, error: 0 });
  expect(countByLevel([])).toEqual({ debug: 0, info: 0, warn: 0, error: 0 });
  expectTypeOf(countByLevel).parameters.toEqualTypeOf<[readonly LogLevel[]]>();
  expectTypeOf(countByLevel).returns.toEqualTypeOf<{
    debug: number;
    info: number;
    warn: number;
    error: number;
  }>();
});

test("境界と組み合わせ", () => {
  expect(countByLevel(["debug", "warn", "warn", "error"])).toStrictEqual({
    debug: 1,
    info: 0,
    warn: 2,
    error: 1,
  });
  expect(countByLevel([])).toStrictEqual({ debug: 0, info: 0, warn: 0, error: 0 });
});

test("default で処理し忘れを検査する", () => {
  for (const name of ["countByLevel"]) {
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
