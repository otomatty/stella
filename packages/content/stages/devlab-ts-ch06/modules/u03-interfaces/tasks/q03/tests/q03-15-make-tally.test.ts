// このファイルは書き換えないでください
import source from "../src/q03-15-make-tally.ts?raw";
import { contract } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type TallyLike, makeTally, countMatches } from "../src/q03-15-make-tally";

test("問15 makeTally", () => {
  const t = makeTally();
  t.increment();
  t.increment();
  expect(t.count).toBe(2);
  expectTypeOf(makeTally).parameters.toEqualTypeOf<[]>();
  expectTypeOf(makeTally).returns.toEqualTypeOf<TallyLike>();
});

test("countMatches の確認", () => {
  expectTypeOf(countMatches).toEqualTypeOf<
    (tally: TallyLike, items: readonly string[], test: (s: string) => boolean) => number
  >();
  const t = makeTally();
  t.increment();
  expect(countMatches(t, ["", "ab", "c"], (s) => s !== "")).toBe(3);
  expect(t.count).toBe(3);
  const other: TallyLike = {
    count: 2,
    increment() {
      this.count += 2;
    },
  };
  expect(countMatches(other, ["a", "b"], (s) => s === "b")).toBe(4);
  expect(countMatches(t, [], () => true)).toBe(3);
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "TallyLike")).toBe(true);
});
