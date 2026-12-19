// このファイルは書き換えないでください
import source from "../src/q05-09-top-scorer.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { topScorer } from "../src/q05-09-top-scorer";
test("問9 topScorer", () => {
  expect(topScorer({ 山田: 70, 佐藤: 90 })).toBe("佐藤");
  expect(topScorer({})).toBeUndefined();
  expectTypeOf(topScorer).parameters.toEqualTypeOf<[Record<string, number>]>();
  expectTypeOf(topScorer).returns.toEqualTypeOf<string | undefined>();
});

test("境界と組み合わせ", () => {
  expect(topScorer({ b: 0, a: 0 })).toBe("b");
  expect(topScorer({ a: -2, b: -1 })).toBe("b");
  expect(topScorer({ a: -Infinity })).toBe("a");
});

test("指定された型の作り方を確認する", () => {
  const tagstopScorer = typeOperators(source, "topScorer");
  expect(tagstopScorer, "topScorer").toContain("Record");
});
