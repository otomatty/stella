// このファイルは書き換えないでください
import source from "../src/q08-12-score-mean.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { scoreMean } from "../src/q08-12-score-mean";
test("問12 scoreMean", () => {
  expect(scoreMean(110, 0, 1)).toBe(34);
  expect(scoreMean(-30, 120, 100)).toBe(67);
  expect(scoreMean(10, 11, 11)).toBe(11);
  expect(scoreMean(0, 0, -2)).toBe(0);
  expect(scoreMean(100, -60, 200)).toBe(67);
  expect(scoreMean(49.4, 49.4, 49.8)).toBe(50);
  expectTypeOf(scoreMean).toEqualTypeOf<(a: number, b: number, c: number) => number>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["scoreMean"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeTruthy();
    expect(
      fn.params.every(
        (p) =>
          p.type === "Identifier" && p.typeAnnotation !== null && p.typeAnnotation !== undefined,
      ),
      name,
    ).toBe(true);
  }
  const body = declaration(source, "scoreMean").body;
  expect(nodes(body, "TSAnyKeyword")).toHaveLength(0);
  const constants = nodes(body, "VariableDeclaration")
    .filter((node) => node.kind === "const")
    .flatMap((node) => nodes(node.declarations, "VariableDeclarator"))
    .flatMap((node) => nodes(node.id, "Identifier"));
  const dividends = nodes(body, "BinaryExpression")
    .filter((node) => node.operator === "/")
    .flatMap((node) => nodes(node.left, "Identifier"));
  expect(
    constants.some((variable) => dividends.some((id) => id.name === variable.name)),
    "合計を const の変数に入れ、その値を3で割ってください",
  ).toBe(true);
});
