// このファイルは書き換えないでください
import source from "../src/q05-16-todo-store.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { TodoStore } from "../src/q05-16-todo-store";

test("問16 TodoStore", () => {
  const store = new TodoStore();
  expect(store.add("a")).toBe(1);
  expect(store.add("b")).toBe(2);
  store.toggle(1);
  expect(store.remaining()).toBe(1);
  store.toggle(1);
  expect(store.remaining()).toBe(2);
  expect(() => {
    store.toggle(9);
  }).toThrow("ToDo がありません: 9");
});

test("状態の変化と境界", () => {
  const s = new TodoStore();
  s.add("A");
  s.add("B");
  s.add("A");
  s.toggle(1);
  const seen: string[] = [];
  expect(
    s.completeWhere((t) => {
      seen.push(t);
      return t === "A";
    }),
  ).toStrictEqual([3]);
  expect(seen).toStrictEqual(["B", "A"]);
  expect(s.remaining()).toBe(1);
  expect(s.completeWhere(() => true)).toStrictEqual([2]);
  expect(s.completeWhere(() => true)).toStrictEqual([]);
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "TodoStore").privateFields).toBeGreaterThan(0);
});
