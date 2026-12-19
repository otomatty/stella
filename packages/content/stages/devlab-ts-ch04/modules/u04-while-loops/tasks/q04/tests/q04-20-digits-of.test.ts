// このファイルは書き換えないでください
import source from "../src/q04-20-digits-of.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { digitsOf, digitReport } from "../src/q04-20-digits-of";
test("問20 digitsOf", () => {
  expect(digitsOf(305)).toEqual([3, 0, 5]);
  expect(digitsOf(0)).toEqual([0]);
  expectTypeOf(digitsOf).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(digitsOf).returns.toEqualTypeOf<number[]>();
});

test("digitReport の確認", () => {
  expect(digitReport([10, 0, 12, 40, 99, -1, 5])).toStrictEqual({
    count: 4,
    total: 26,
    labels: ["I", "III", "IV", "-"],
  });
  expect(digitReport([2, 5])).toStrictEqual({ count: 2, total: 7, labels: ["II", "V"] });
  expect(digitReport([-2, 2])).toStrictEqual({ count: 0, total: 0, labels: [] });
  expect(digitReport([0, 0])).toStrictEqual({ count: 0, total: 0, labels: [] });
  expectTypeOf(digitReport).toEqualTypeOf<
    (values: readonly number[]) => { count: number; total: number; labels: string[] }
  >();
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(
    nodes(declaration(source, "digitsOf").body, "DoWhileStatement").length,
    "digitsOf",
  ).toBeGreaterThan(0);
});
