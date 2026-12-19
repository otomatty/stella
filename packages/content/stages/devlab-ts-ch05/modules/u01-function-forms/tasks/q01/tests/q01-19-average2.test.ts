// このファイルは書き換えないでください
import source from "../src/q01-19-average2.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { average2, pairResults } from "../src/q01-19-average2";
test("問19 average2", () => {
  expect(average2(3, 8)).toBe(5.5);
  expectTypeOf(average2).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(average2).returns.toEqualTypeOf<number>();
});

test("pairResults の確認", () => {
  expect(
    pairResults([
      [59, 60],
      [50, 68],
    ]),
  ).toStrictEqual(["60点：合格", "59点：不合格"]);
  expect(pairResults([[0, 0]])).toStrictEqual(["0点：不合格"]);
  expect(pairResults([])).toStrictEqual([]);
  expectTypeOf(pairResults).toEqualTypeOf<(pairs: readonly [number, number][]) => string[]>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "average2").kind).toBe("ArrowFunctionExpression");
  expect(functionKind(source, "pairResults").kind).toBe("ArrowFunctionExpression");
});
