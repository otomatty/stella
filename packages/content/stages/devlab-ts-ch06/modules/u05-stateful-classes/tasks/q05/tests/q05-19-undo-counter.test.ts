// このファイルは書き換えないでください
import source from "../src/q05-19-undo-counter.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { UndoCounter, LimitedCounter } from "../src/q05-19-undo-counter";

test("問19 UndoCounter", () => {
  const c = new UndoCounter();
  c.increment();
  c.increment();
  c.undo();
  expect(c.value()).toBe(1);
  c.undo();
  c.undo();
  expect(c.value()).toBe(0);
});

test("状態の変化と境界", () => {
  const c = new UndoCounter();
  expect(c.redo()).toBe(false);
  expect(c.run("inc", "inc", "undo", "undo", "undo", "redo")).toStrictEqual([1, 2, 1, 0, 0, 1]);
  expect(c.redo()).toBe(true);
  expect(c.value()).toBe(2);
  expect(c.run("undo", "inc", "redo")).toStrictEqual([1, 2, 2]);
  expect(new UndoCounter().value()).toBe(0);
});

test("上限に達した後の操作", () => {
  const limited = new LimitedCounter(2);
  expect(limited.run("inc", "inc")).toStrictEqual([1, 2]);
  expect(() => limited.run("inc", "undo")).toThrow("上限です");
  expect(limited.value()).toBe(2);
  expect(limited.run("undo", "redo")).toStrictEqual([1, 2]);
  expect(() => {
    new LimitedCounter(0).increment();
  }).toThrow("上限です");
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "UndoCounter").privateFields).toBeGreaterThan(0);
  expect(concrete(source, "LimitedCounter").parent).toBe("UndoCounter");
});
