// このファイルは書き換えないでください
import source from "../src/q03-11-average-of2.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { averageOf2, scoreLine } from "../src/q03-11-average-of2";
test("問11 averageOf2", () => {
  expect(averageOf2(4, 6)).toBe(5);
  expect(averageOf2(4)).toBe(4);
  expectTypeOf(averageOf2).parameters.toEqualTypeOf<[number, number?]>();
  expectTypeOf(averageOf2).returns.toEqualTypeOf<number>();
});

test("scoreLine の確認", () => {
  expect(scoreLine(80)).toBe("1回：80.0点");
  expect(scoreLine(80, 0)).toBe("2回：40.0点");
  expect(scoreLine(80, 81)).toBe("2回：80.5点");
  expectTypeOf(scoreLine).toEqualTypeOf<(a: number, b?: number) => string>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "averageOf2").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
