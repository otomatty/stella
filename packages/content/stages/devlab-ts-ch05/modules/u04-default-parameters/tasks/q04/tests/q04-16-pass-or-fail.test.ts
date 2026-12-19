// このファイルは書き換えないでください
import source from "../src/q04-16-pass-or-fail.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { passOrFail, recordGrades } from "../src/q04-16-pass-or-fail";
test("問16 passOrFail", () => {
  expect(passOrFail(70)).toBe("合格");
  expect(passOrFail(70, 80)).toBe("不合格");
  expectTypeOf(passOrFail).parameters.toEqualTypeOf<[number, number?]>();
  expectTypeOf(passOrFail).returns.toEqualTypeOf<"合格" | "不合格">();
});

test("recordGrades の確認", () => {
  expect(recordGrades([], [59, 60])).toBe(1);
  expect(recordGrades([], [0, 1], 0)).toBe(2);
  expect(recordGrades([], [])).toBe(0);

  expectTypeOf(recordGrades).toEqualTypeOf<
    (log: string[], scores: readonly number[], pass?: number, label?: string) => number
  >();
  const emptyLabel: string[] = [];
  expect(recordGrades(emptyLabel, [59, 60], undefined, "")).toBe(1);
  expect(emptyLabel).toStrictEqual([": 不合格", ": 合格"]);
  const lines = ["先"];
  expect(recordGrades(lines, [40, 90], undefined, "結果")).toBe(1);
  expect(lines).toStrictEqual(["先", "結果: 不合格", "結果: 合格"]);
});

test("引数の書き方を確かめる", () => {
  const [, , pass, label] = declaration(source, "recordGrades").params;
  expect(pass?.type).toBe("AssignmentPattern");
  expect(label?.type === "Identifier" && label.optional).toBe(true);
  expect(
    declaration(source, "passOrFail").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(1);
});
