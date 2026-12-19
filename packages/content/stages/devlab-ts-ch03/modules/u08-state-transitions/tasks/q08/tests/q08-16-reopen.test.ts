// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { reopen, type Ticket, reassign } from "../src/q08-16-reopen";
test("問16 reopen", () => {
  expect(reopen({ status: "closed", title: "バグ", resolution: "修正" })).toEqual({
    status: "open",
    title: "バグ",
  });
  expect(reopen({ status: "open", title: "バグ" })).toEqual({ status: "open", title: "バグ" });
  expectTypeOf(reopen).parameters.toEqualTypeOf<[Ticket]>();
  expectTypeOf(reopen).returns.toEqualTypeOf<Ticket>();
});

test("reassign の確認", () => {
  expect(reassign({ status: "closed", title: "X", resolution: "済" }, "海")).toStrictEqual({
    status: "assigned",
    title: "X",
    assignee: "海",
  });
  expect(reassign({ status: "closed", title: "X", resolution: "済" }, null)).toStrictEqual({
    status: "open",
    title: "X",
  });
  expect(reassign({ status: "assigned", title: "X", assignee: "甲" }, null)).toStrictEqual({
    status: "assigned",
    title: "X",
    assignee: "甲",
  });
  expectTypeOf(reassign).toEqualTypeOf<(ticket: Ticket, assignee: string | null) => Ticket>();
});
