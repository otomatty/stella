// このファイルは書き換えないでください
import source from "../src/q01-14-max-of3.ts?raw";
import { declaration, nodes } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { maxOf3, bestGap } from "../src/q01-14-max-of3";
test("問14 maxOf3", () => {
  expect(maxOf3(3, 9, 2)).toBe(9);
  expect(maxOf3(7, 1, 5)).toBe(7);
  expect(maxOf3(-3, -2, -1)).toBe(-1);
});

test("最大の値が複数ある場合", () => {
  expect(maxOf3(-1, -1, -3)).toBe(-1);
  expect(maxOf3(4, 4, 4)).toBe(4);
  expect(maxOf3(3, 2, 3)).toBe(3);
});

test("bestGap の確認", () => {
  expect(bestGap(6, 3, 0)).toBe(3);
  expect(bestGap(-5, -5, -5)).toBe(0);
  expect(bestGap(-3, -1, -3)).toBeCloseTo(1.3333333333333333);
  expectTypeOf(bestGap).toEqualTypeOf<(a: number, b: number, c: number) => number>();
});

test("指定された変数と処理を maxOf3 で使う", () => {
  const body = declaration(source, "maxOf3").body;
  expect(nodes(body, "IfStatement").length).toBeGreaterThan(0);
  expect(
    nodes(body, "MemberExpression").some((m) =>
      nodes(m.property, "Identifier").some((id) => id.name === "max"),
    ),
  ).toBe(false);
});
