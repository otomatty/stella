// このファイルは書き換えないでください
import source from "../src/q03-17-sum-up-to3.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { sumUpTo3, meanUpTo3 } from "../src/q03-17-sum-up-to3";
test("問17 sumUpTo3", () => {
  expect(sumUpTo3(1)).toBe(1);
  expect(sumUpTo3(1, 2)).toBe(3);
  expect(sumUpTo3(1, 2, 3)).toBe(6);
  expectTypeOf(sumUpTo3).parameters.toEqualTypeOf<[number, number?, number?]>();
  expectTypeOf(sumUpTo3).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(sumUpTo3(1, undefined, 3)).toBe(4);
});

test("meanUpTo3 の確認", () => {
  expect(meanUpTo3(9)).toBe(9);
  expect(meanUpTo3(8, 0)).toBe(4);
  expect(meanUpTo3(4, undefined, 2)).toBe(3);
  expect(meanUpTo3(6, 0, 3)).toBe(3);
  expect(meanUpTo3(NaN, 3)).toBe(null);
  expect(meanUpTo3(2, Infinity)).toBe(null);
  expect(meanUpTo3(1, undefined, -Infinity)).toBe(null);
  expectTypeOf(meanUpTo3).toEqualTypeOf<(a: number, b?: number, c?: number) => number | null>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "sumUpTo3").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(2);
});
