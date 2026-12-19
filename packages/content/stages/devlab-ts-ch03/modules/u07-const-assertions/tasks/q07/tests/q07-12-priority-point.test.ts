// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { priorityPoint, type Priority, priorityTotal } from "../src/q07-12-priority-point";
test("問12 priorityPoint", () => {
  expect(priorityPoint("high")).toBe(3);
  expect(priorityPoint("low")).toBe(1);
  expectTypeOf(priorityPoint).parameters.toEqualTypeOf<[Priority]>();
  expectTypeOf(priorityPoint).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(priorityPoint("middle")).toBe(2);
});

test("priorityTotal の確認", () => {
  expect(
    priorityTotal([
      { priority: "middle", done: false },
      { priority: "high", done: true },
      { priority: "low", done: false },
    ]),
  ).toBe(3);
  expect(
    priorityTotal([
      { priority: "high", done: false },
      { priority: "high", done: false },
    ]),
  ).toBe(6);
  expect(priorityTotal([])).toBe(0);
  expectTypeOf(priorityTotal).toEqualTypeOf<
    (tasks: readonly { priority: Priority; done: boolean }[]) => number
  >();
});
