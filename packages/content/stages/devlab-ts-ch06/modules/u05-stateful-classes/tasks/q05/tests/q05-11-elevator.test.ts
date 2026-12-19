// このファイルは書き換えないでください
import source from "../src/q05-11-elevator.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { Elevator } from "../src/q05-11-elevator";

test("問11 Elevator", () => {
  const e = new Elevator(5);
  expect(e.current()).toBe(1);
  e.goTo(3);
  expect(e.current()).toBe(3);
  expect(e.history()).toEqual([1, 3]);
  expect(() => {
    e.goTo(6);
  }).toThrow("その階はありません");
});

test("状態の変化と境界", () => {
  const e = new Elevator(4);
  const bad: number[] = [];
  expect(
    e.visit([0, 4, 2, 5], (n) => {
      bad.push(n);
    }),
  ).toBe(2);
  expect(bad).toStrictEqual([0, 5]);
  e.history().pop();
  expect(e.history()).toStrictEqual([1, 4, 2]);
  expect(
    e.visit([], (n) => {
      bad.push(n);
    }),
  ).toBe(2);
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "Elevator").privateFields).toBeGreaterThan(0);
});
