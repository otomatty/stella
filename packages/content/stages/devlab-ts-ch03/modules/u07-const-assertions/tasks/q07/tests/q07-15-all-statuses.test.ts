// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { allStatuses, type Status, unusedStatuses } from "../src/q07-15-all-statuses";
test("問15 allStatuses", () => {
  expect(allStatuses()).toEqual(["todo", "doing", "done"]);
  expectTypeOf(allStatuses).returns.toEqualTypeOf<Status[]>();
});

test("unusedStatuses の確認", () => {
  expect(unusedStatuses(["doing", "doing"])).toStrictEqual(["todo", "done"]);
  expect(unusedStatuses([])).toStrictEqual(["todo", "doing", "done"]);
  expect(unusedStatuses(["todo", "doing", "done"])).toStrictEqual([]);
  expectTypeOf(unusedStatuses).toEqualTypeOf<(used: readonly Status[]) => Status[]>();
  const a = allStatuses();
  a.pop();
  expect(allStatuses()).toStrictEqual(["todo", "doing", "done"]);
});
