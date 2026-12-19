// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { perimeterOf, type Paper, type Box, frameTotal } from "../src/q07-14-perimeter-of";
test("問14 perimeterOf", () => {
  const paper: Paper = { width: 3, height: 4 };
  const box: Box = { width: 1, height: 1, depth: 9 };
  expect(perimeterOf(paper)).toBe(14);
  expect(perimeterOf(box)).toBe(4);
  expectTypeOf(perimeterOf).parameters.toEqualTypeOf<[{ width: number; height: number }]>();
  expectTypeOf(perimeterOf).returns.toEqualTypeOf<number>();
});

test("frameTotal の確認", () => {
  expect(
    frameTotal([
      { width: 2, height: 5 },
      { width: 1, height: 3 },
    ]),
  ).toBe(22);
  expect(frameTotal([])).toBe(0);
  expectTypeOf(frameTotal).toEqualTypeOf<
    (shapes: readonly { width: number; height: number }[]) => number
  >();
  const box = { width: 2, height: 3, depth: 100 };
  expect(frameTotal([box])).toBe(10);
});
