// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isFinished, type TaskStatus, completion } from "../src/q02-17-is-finished";
test("問17 isFinished", () => {
  expectTypeOf<TaskStatus>().toEqualTypeOf<"todo" | "doing" | "done">();
  expect(isFinished("done")).toBe(true);
  expect(isFinished("doing")).toBe(false);
  expectTypeOf(isFinished).parameters.toEqualTypeOf<[TaskStatus]>();
  expectTypeOf(isFinished).returns.toEqualTypeOf<boolean>();
});

test("completion の確認", () => {
  expect(completion(["doing", "done", "done"])).toBe(67);
  expect(completion(["todo"])).toBe(0);
  expect(completion(["done"])).toBe(100);
  expect(completion([])).toBe("未登録");
  expectTypeOf(completion).toEqualTypeOf<
    (tasks: readonly (TaskStatus | "cancelled")[]) => number | "未登録"
  >();
});

test("境界と組み合わせ", () => {
  expect(completion(["done", "cancelled", "doing"])).toBe(50);
  expect(completion(["cancelled"])).toBe("未登録");
});
