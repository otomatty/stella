// このファイルは書き換えないでください
import source from "../src/q05-18-rate-limiter.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { RateLimiter, Gate } from "../src/q05-18-rate-limiter";

test("問18 RateLimiter", () => {
  const limiter = new RateLimiter(2, 1000);
  expect(limiter.hit(0)).toBe(true);
  expect(limiter.hit(100)).toBe(true);
  expect(limiter.hit(200)).toBe(false);
  expect(limiter.hit(1100)).toBe(true);
});

test("状態の変化と境界", () => {
  const r = new RateLimiter(2, 10);
  const times: number[] = [];
  expect(
    r.run([0, 0, 1, 9, 10, 11, 12], (t) => {
      times.push(t);
    }),
  ).toStrictEqual([1, 9, 12]);
  expect(times).toStrictEqual([0, 0, 10, 11]);
  expect(r.hit(19)).toBe(false);
  expect(r.hit(20)).toBe(true);
  expect(new RateLimiter(0, 10).hit(0)).toBe(false);
});

test("入口ごとの利用制限", () => {
  const g = new Gate(1, 4);
  expect(g.admit("東", 0)).toBe(true);
  expect(g.admit("西", 1)).toBe(true);
  expect(g.admit("東", 2)).toBe(false);
  expect(g.admit("東", 4)).toBe(true);
  expect(g.admit("西", 4)).toBe(false);
  expect(new Gate(1, 4).admit("東", 4)).toBe(true);
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "RateLimiter").privateFields).toBeGreaterThan(0);
});
