// このファイルは書き換えないでください
import source from "../src/q07-11-should-notify.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { shouldNotify, type LogLevel, notifyIndices } from "../src/q07-11-should-notify";
test("問11 shouldNotify", () => {
  expect(shouldNotify("debug")).toBe(false);
  expect(shouldNotify("info")).toBe(false);
  expect(shouldNotify("warn")).toBe(true);
  expect(shouldNotify("error")).toBe(true);
  expectTypeOf(shouldNotify).parameters.toEqualTypeOf<[LogLevel]>();
  expectTypeOf(shouldNotify).returns.toEqualTypeOf<boolean>();
});

test("notifyIndices の確認", () => {
  expect(notifyIndices(["info", "warn", "debug", "error"])).toStrictEqual([1, 3]);
  expect(notifyIndices(["debug"])).toStrictEqual([]);
  expectTypeOf(notifyIndices).toEqualTypeOf<(levels: readonly LogLevel[]) => number[]>();
});

test("default で処理し忘れを検査する", () => {
  for (const name of ["shouldNotify"]) {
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
