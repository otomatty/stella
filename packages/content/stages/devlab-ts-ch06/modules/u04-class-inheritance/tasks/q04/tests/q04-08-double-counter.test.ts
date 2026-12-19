// このファイルは書き換えないでください
import source from "../src/q04-08-double-counter.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { Counter, DoubleCounter } from "../src/q04-08-double-counter";

test("問8 DoubleCounter", () => {
  expect(new Counter().increment()).toBe(1);
  const d = new DoubleCounter();
  d.increment();
  expect(d.increment()).toBe(4);
});

test("状態の変化と境界", () => {
  const a = new DoubleCounter();
  a.increment();
  expect(a.advance(2)).toStrictEqual([4, 6]);
  expect(a.advance(0)).toStrictEqual([]);
  expect(a.increment()).toBe(8);
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "DoubleCounter").parent).toBe("Counter");
});
