// このファイルは書き換えないでください
import source from "../src/q02-17-review.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { Review } from "../src/q02-17-review";

test("問17 Review", () => {
  const r = new Review();
  expect(r.average()).toBe(0);
  r.add(4);
  r.add(5);
  expect(r.average()).toBe(4.5);
  expect(() => {
    r.add(6);
  }).toThrow("評価は1〜5です");
  // @ts-expect-error 評価の配列は private
  expectTypeOf<Review>().toHaveProperty("ratings");
});

test("状態の変化と境界", () => {
  const r = new Review();
  const bad: number[] = [];
  expect(
    r.collect([0, 2.1, 6], (n) => {
      bad.push(n);
    }),
  ).toBe(0);
  r.add(4);
  expect(
    r.collect(Object.freeze([1, 0, 5]), (n) => {
      bad.push(n);
    }),
  ).toBeCloseTo(10 / 3);
  expect(bad).toStrictEqual([0, 2.1, 6, 0]);
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "Review").privateFields).toBeGreaterThanOrEqual(1);
});
