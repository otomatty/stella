// このファイルは書き換えないでください
import source from "../src/q07-17-signal-seconds.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { signalSeconds, type Signal, signalLimit } from "../src/q07-17-signal-seconds";
test("問17 signalSeconds", () => {
  expect(signalSeconds("green")).toBe(30);
  expect(signalSeconds("yellow")).toBe(3);
  expect(signalSeconds("red")).toBe(27);
  expectTypeOf(signalSeconds).parameters.toEqualTypeOf<[Signal]>();
  expectTypeOf(signalSeconds).returns.toEqualTypeOf<number>();
});

test("signalLimit の確認", () => {
  expect(signalLimit(["green", "yellow", "red"], 33)).toBe(2);
  expect(signalLimit(["red", "green", "yellow"], 30)).toBe(1);
  expect(signalLimit(["green"], 29)).toBe(0);
  expect(signalLimit([], 1)).toBe(0);
  expectTypeOf(signalLimit).toEqualTypeOf<
    (signals: readonly Signal[], seconds: number) => number
  >();
});

test("default で処理し忘れを検査する", () => {
  for (const name of ["signalSeconds"]) {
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
