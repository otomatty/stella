// このファイルは書き換えないでください
import source from "../src/q05-17-lap-timer.ts?raw";
import { contract, concrete } from "./syntax";
import { expect, test } from "vitest";
import { LapTimer, type Clock } from "../src/q05-17-lap-timer";

test("問17 LapTimer", () => {
  const timer = new LapTimer();
  timer.start(1000);
  expect(timer.lap(1500)).toBe(500);
  expect(timer.lap(1800)).toBe(300);
  expect(timer.laps()).toEqual([500, 300]);
});

test("状態の変化と境界", () => {
  let time = 10;
  const clk: Clock = { now: () => time };
  const t = new LapTimer();
  t.start(1);
  t.lap(2);
  const result = t.measure(clk, [
    () => {
      time += 5;
    },
    () => {
      time += 2;
    },
  ]);
  expect(result).toStrictEqual([5, 2]);
  result.pop();
  expect(t.laps()).toStrictEqual([5, 2]);
  expect(t.measure(clk, [])).toStrictEqual([]);
  expect(t.laps()).toStrictEqual([]);
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "LapTimer").privateFields).toBeGreaterThan(0);
  expect(contract(source, "Clock")).toBe(true);
});
