// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { assigneeOf, type Ticket, workload } from "../src/q08-17-assignee-of";
test("問17 assigneeOf", () => {
  expect(assigneeOf({ status: "assigned", title: "バグ", assignee: "山田" })).toBe("山田");
  expect(assigneeOf({ status: "open", title: "バグ" })).toBeUndefined();
  expectTypeOf(assigneeOf).parameters.toEqualTypeOf<[Ticket]>();
  expectTypeOf(assigneeOf).returns.toEqualTypeOf<string | undefined>();
});

test("workload の確認", () => {
  expect(
    workload([
      { status: "open", title: "a" },
      { status: "assigned", title: "b", assignee: "海" },
      { status: "assigned", title: "c", assignee: "海" },
      { status: "closed", title: "d", resolution: "済" },
    ]),
  ).toStrictEqual({ waiting: 1, byPerson: { 海: 2 } });
  expect(workload([])).toStrictEqual({ waiting: 0, byPerson: {} });
  expect(workload([{ status: "closed", title: "x", resolution: "済" }])).toStrictEqual({
    waiting: 0,
    byPerson: {},
  });
  expectTypeOf(workload).toEqualTypeOf<
    (tickets: readonly Ticket[]) => { waiting: number; byPerson: { [name: string]: number } }
  >();
});
