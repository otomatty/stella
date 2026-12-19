import source from "../src/q07-never.ts?raw";
import { declaration, nodes } from "./syntax";
import { describe, expect, expectTypeOf, test } from "vitest";
import {
  type Shape,
  type TaskStatus,
  area,
  assertNever,
  statusLabel,
  reviewArea,
} from "../src/q07-never";

describe("assertNever", () => {
  test("呼ばれたら Error を投げる", () => {
    expect(() => assertNever("x" as never)).toThrow(Error);
  });

  test("引数と戻り値の型は never", () => {
    expectTypeOf(assertNever).parameters.toEqualTypeOf<[never]>();
    // 戻り値が never でなければ、この関数の戻り値の型注釈 never と合わずに型エラーになる
    const call = (value: never): never => assertNever(value);
    expect(() => call("x" as never)).toThrow(Error);
    // @ts-expect-error never 以外の値は渡せない
    expectTypeOf(assertNever).toBeCallableWith("x");
  });
});

describe("area", () => {
  test("図形ごとの面積", () => {
    expect(area({ kind: "circle", radius: 1 })).toBeCloseTo(Math.PI);
    expect(area({ kind: "square", size: 3 })).toBe(9);
    expect(area({ kind: "triangle", base: 3, height: 4 })).toBe(6);
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(area).parameters.toEqualTypeOf<[Shape]>();
    expectTypeOf(area).returns.toEqualTypeOf<number>();
  });
});

describe("statusLabel", () => {
  test("状態ごとの表示名", () => {
    expect(statusLabel("todo")).toBe("未着手");
    expect(statusLabel("doing")).toBe("作業中");
    expect(statusLabel("review")).toBe("確認待ち");
    expect(statusLabel("done")).toBe("完了");
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(statusLabel).parameters.toEqualTypeOf<[TaskStatus]>();
    expectTypeOf(statusLabel).returns.toEqualTypeOf<string>();
  });
});

test("reviewArea の確認", () => {
  expect(
    reviewArea(
      [
        { shape: { kind: "circle", radius: 1 }, status: "review" },
        { shape: { kind: "square", size: 5 }, status: "done" },
      ],
      3,
    ),
  ).toStrictEqual(["確認待ち: 3.1"]);
  expect(
    reviewArea([{ shape: { kind: "triangle", base: 2, height: 5 }, status: "doing" }], 5),
  ).toStrictEqual(["作業中: 5.0"]);
  expect(() => reviewArea([], "1")).toThrow(Error);
  expect(() => reviewArea([], -1)).toThrow(Error);
  expectTypeOf(reviewArea).toEqualTypeOf<
    (items: readonly { shape: Shape; status: TaskStatus }[], minimum: unknown) => string[]
  >();
});

test("default で処理し忘れを検査する", () => {
  for (const name of ["area", "statusLabel"]) {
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
