// このファイルは書き換えないでください
import source from "../src/q07-18-op-name.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { opName, type Op, operationText } from "../src/q07-18-op-name";
test("問18 opName", () => {
  expect(opName("add")).toBe("足し算");
  expect(opName("sub")).toBe("引き算");
  expect(opName("mul")).toBe("掛け算");
  expectTypeOf(opName).parameters.toEqualTypeOf<[Op]>();
  expectTypeOf(opName).returns.toEqualTypeOf<"足し算" | "引き算" | "掛け算">();
});

test("operationText の確認", () => {
  expect(operationText("mul", 2, 4)).toBe("掛け算: 8");
  expect(operationText("sub", 1, 3)).toBe("引き算: -2");
  expect(operationText("add", 0, 0)).toBe("足し算: 0");
  expect(() => operationText(false, 3, 5)).toThrow("演算不正");
  expectTypeOf(operationText).toEqualTypeOf<(value: unknown, a: number, b: number) => string>();
});

test("default で処理し忘れを検査する", () => {
  for (const name of ["opName"]) {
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
