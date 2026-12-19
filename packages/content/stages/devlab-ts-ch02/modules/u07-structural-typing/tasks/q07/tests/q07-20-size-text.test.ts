// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { sizeText, type Paper, sizeSummary } from "../src/q07-20-size-text";
test("問20 sizeText", () => {
  const paper: Paper = { width: 210, height: 297 };
  expect(sizeText(paper)).toBe("210 × 297");
  expectTypeOf(sizeText).parameters.toEqualTypeOf<[{ width: number; height: number }]>();
  expectTypeOf(sizeText).returns.toEqualTypeOf<string>();
});

test("sizeSummary の確認", () => {
  expect(
    sizeSummary(
      [
        { width: 1, height: 2 },
        { width: 3, height: 2 },
        { width: 6, height: 1 },
      ],
      { minArea: 3 },
    ),
  ).toStrictEqual({ total: 12, largest: [1, "3 × 2"] });
  expect(sizeSummary([], {})).toStrictEqual({ total: 0, largest: undefined });
  expect(sizeSummary([{ width: 1, height: 1 }], { minArea: 2 })).toStrictEqual({
    total: 0,
    largest: undefined,
  });
  expect(sizeSummary([{ width: 0, height: 1 }], {})).toStrictEqual({
    total: 0,
    largest: [0, "0 × 1"],
  });
  expectTypeOf(sizeSummary).toEqualTypeOf<
    (
      items: readonly { width: number; height: number }[],
      options: { minArea?: number },
    ) => { total: number; largest: [number, string] | undefined }
  >();
  const rows = Object.freeze([
    { width: 1, height: 2, url: "a" },
    { width: 2, height: 3, depth: 9 },
  ]);
  expect(sizeSummary(rows, {})).toStrictEqual({ total: 8, largest: [1, "2 × 3"] });
});
