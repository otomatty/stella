// このファイルは書き換えないでください
import source from "../src/q03-05-countdown-from.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { countdownFrom } from "../src/q03-05-countdown-from";
test("問5 countdownFrom", () => {
  expect(countdownFrom(3)).toEqual([3, 2, 1]);
  expect(countdownFrom(5, 3)).toEqual([5, 4, 3]);
  expectTypeOf(countdownFrom).parameters.toEqualTypeOf<[number, number?]>();
  expectTypeOf(countdownFrom).returns.toEqualTypeOf<number[]>();
});

test("境界と組み合わせ", () => {
  expect(countdownFrom(2, 0)).toStrictEqual([2, 1, 0]);
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "countdownFrom").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
