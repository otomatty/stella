// このファイルは書き換えないでください
import source from "../src/q07-16-fruit-emoji.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { fruitEmoji, type Fruit, fruitLabels } from "../src/q07-16-fruit-emoji";
test("問16 fruitEmoji", () => {
  expect(fruitEmoji("apple")).toBe("🍎");
  expect(fruitEmoji("banana")).toBe("🍌");
  expect(fruitEmoji("cherry")).toBe("🍒");
  expectTypeOf(fruitEmoji).parameters.toEqualTypeOf<[Fruit]>();
  expectTypeOf(fruitEmoji).returns.toEqualTypeOf<"🍎" | "🍌" | "🍒">();
});

test("fruitLabels の確認", () => {
  expect(fruitLabels([" APPLE ", null, "cherry"])).toStrictEqual(["🍎", "?", "🍒"]);
  expect(fruitLabels(["banana", false, "pear"])).toStrictEqual(["🍌", "?", "?"]);
  expect(fruitLabels([])).toStrictEqual([]);
  expectTypeOf(fruitLabels).toEqualTypeOf<(items: readonly unknown[]) => string[]>();
});

test("default で処理し忘れを検査する", () => {
  for (const name of ["fruitEmoji"]) {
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
