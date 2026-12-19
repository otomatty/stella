// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { rankPoint, type Rank, rankTotal } from "../src/q02-16-rank-point";
test("問16 rankPoint", () => {
  expectTypeOf<Rank>().toEqualTypeOf<"gold" | "silver" | "bronze">();
  expect(rankPoint("gold")).toBe(3);
  expect(rankPoint("silver")).toBe(2);
  expect(rankPoint("bronze")).toBe(1);
  expectTypeOf(rankPoint).parameters.toEqualTypeOf<[Rank]>();
  expectTypeOf(rankPoint).returns.toEqualTypeOf<number>();
});

test("rankTotal の確認", () => {
  expect(rankTotal(["gold", "欠場", "bronze"], { double: true })).toBe(8);
  expect(rankTotal(["silver", "silver"], {})).toBe(4);
  expect(rankTotal(["欠場"], {})).toBe(0);
  expectTypeOf(rankTotal).toEqualTypeOf<
    (results: readonly (Rank | "欠場")[], options: { double?: boolean }) => number
  >();
});
