// このファイルは書き換えないでください
import source from "../src/q03-13-elapsed-since.ts?raw";
import { contract, concrete } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { type Clock, FixedClock, elapsedSince, measure } from "../src/q03-13-elapsed-since";

test("問13 FixedClock", () => {
  const clock: Clock = new FixedClock(1500);
  expect(elapsedSince(clock, 1000)).toBe(500);
  expect(elapsedSince({ now: () => 10 }, 4)).toBe(6);
});

test("measure の確認", () => {
  expectTypeOf(measure).toEqualTypeOf<(clock: Clock, work: () => void) => number>();
  const calls: string[] = [];
  const clock: Clock = {
    now: () => {
      calls.push("読む");
      return calls.length * 4;
    },
  };
  expect(
    measure(clock, () => {
      calls.push("実行");
    }),
  ).toBe(8);
  expect(calls).toStrictEqual(["読む", "実行", "読む"]);
  expect(
    measure(new FixedClock(50), () => {
      return;
    }),
  ).toBe(0);
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "Clock")).toBe(true);
  expect(concrete(source, "FixedClock").interfaces).toContain("Clock");
});
