// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { prevStatus, type Status, rewind } from "../src/q07-11-prev-status";
test("問11 prevStatus", () => {
  expect(prevStatus("done")).toBe("doing");
  expect(prevStatus("doing")).toBe("todo");
  expect(prevStatus("todo")).toBe("todo");
  expectTypeOf(prevStatus).parameters.toEqualTypeOf<[Status]>();
  expectTypeOf(prevStatus).returns.toEqualTypeOf<Status>();
});

test("rewind の確認", () => {
  expect(rewind("done", 1)).toBe("doing");
  expect(rewind("done", 3)).toBe("todo");
  expect(rewind("doing", 0)).toBe("doing");
  expectTypeOf(rewind).toEqualTypeOf<(status: Status, steps: number) => Status>();
});
