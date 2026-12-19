// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { orientation, type Paper, type Box, wideArea } from "../src/q07-15-orientation";
test("問15 orientation", () => {
  const paper: Paper = { width: 210, height: 297 };
  const box: Box = { width: 30, height: 20, depth: 10 };
  expect(orientation(paper)).toBe("縦長");
  expect(orientation(box)).toBe("横長");
  expect(orientation({ width: 1, height: 1 })).toBe("正方形");
  expectTypeOf(orientation).parameters.toEqualTypeOf<[{ width: number; height: number }]>();
  expectTypeOf(orientation).returns.toEqualTypeOf<"横長" | "縦長" | "正方形">();
});

test("境界と組み合わせ", () => {
  const deep = { width: 1, height: 3, depth: 10 };
  expect(orientation(deep)).toBe("縦長");
});

test("wideArea の確認", () => {
  expect(
    wideArea([
      { width: 5, height: 2 },
      { width: 3, height: 3 },
      { width: 1, height: 4 },
    ]),
  ).toBe(10);
  expect(wideArea(Object.freeze([{ width: 4, height: 1, depth: 2 }]))).toBe(4);
  expect(wideArea([])).toBe(0);
  expectTypeOf(wideArea).toEqualTypeOf<
    (items: readonly { width: number; height: number }[]) => number
  >();
});
