// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { sumArea, type Box, type Paper, areaGroups } from "../src/q07-19-sum-area";
test("問19 sumArea", () => {
  const box: Box = { width: 2, height: 3, depth: 4 };
  const paper: Paper = { width: 1, height: 1 };
  expect(sumArea([box, paper])).toBe(7);
  expectTypeOf(sumArea).parameters.toEqualTypeOf<[readonly { width: number; height: number }[]]>();
  expectTypeOf(sumArea).returns.toEqualTypeOf<number>();
});

test("areaGroups の確認", () => {
  expect(
    areaGroups([
      { width: 4, height: 2 },
      { width: 1, height: 3 },
      { width: 2, height: 2 },
    ]),
  ).toStrictEqual({ wide: 8, tall: 3, square: 4 });
  expect(areaGroups([])).toStrictEqual({ wide: 0, tall: 0, square: 0 });
  expectTypeOf(areaGroups).toEqualTypeOf<
    (shapes: readonly { width: number; height: number }[]) => {
      wide: number;
      tall: number;
      square: number;
    }
  >();
  const box = { width: 4, height: 1, depth: 9 };
  expect(areaGroups([box, box])).toStrictEqual({ wide: 8, tall: 0, square: 0 });
});
