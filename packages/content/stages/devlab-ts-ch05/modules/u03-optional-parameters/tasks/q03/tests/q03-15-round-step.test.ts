// このファイルは書き換えないでください
import source from "../src/q03-15-round-step.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { roundStep, roundedMean } from "../src/q03-15-round-step";
test("問15 roundStep", () => {
  expect(roundStep(17, 5)).toBe(15);
  expect(roundStep(18, 5)).toBe(20);
  expect(roundStep(2.6)).toBe(3);
  expectTypeOf(roundStep).parameters.toEqualTypeOf<[number, number?]>();
  expectTypeOf(roundStep).returns.toEqualTypeOf<number>();
});

test("roundedMean の確認", () => {
  expect(roundedMean([10, 11])).toBe(11);
  expect(roundedMean([8, 15], 5)).toBe(10);
  expect(roundedMean([], 2)).toBeUndefined();
  expectTypeOf(roundedMean).toEqualTypeOf<
    (numbers: readonly number[], step?: number) => number | undefined
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "roundStep").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
