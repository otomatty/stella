// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { statusIndex, type Status, byStatus } from "../src/q07-10-status-index";
test("問10 statusIndex", () => {
  expect(statusIndex("todo")).toBe(0);
  expect(statusIndex("done")).toBe(2);
  expectTypeOf(statusIndex).parameters.toEqualTypeOf<[Status]>();
  expectTypeOf(statusIndex).returns.toEqualTypeOf<number>();
});

test("byStatus の確認", () => {
  expect(byStatus(["done", "todo", "doing", "todo"])).toStrictEqual([
    [0, "todo"],
    [0, "todo"],
    [1, "doing"],
    [2, "done"],
  ]);
  expect(byStatus([])).toStrictEqual([]);
  expectTypeOf(byStatus).toEqualTypeOf<(items: readonly Status[]) => [number, Status][]>();
});
