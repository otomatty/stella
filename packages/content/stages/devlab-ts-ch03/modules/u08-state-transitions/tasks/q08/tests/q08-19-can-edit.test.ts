// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { canEdit, type Ticket, renameTicket } from "../src/q08-19-can-edit";
test("問19 canEdit", () => {
  expect(canEdit({ status: "open", title: "バグ" })).toBe(true);
  expect(canEdit({ status: "closed", title: "バグ", resolution: "修正" })).toBe(false);
  expectTypeOf(canEdit).parameters.toEqualTypeOf<[Ticket]>();
  expectTypeOf(canEdit).returns.toEqualTypeOf<boolean>();
});

test("renameTicket の確認", () => {
  expect(renameTicket({ status: "assigned", title: "旧", assignee: "A" }, " 新 ")).toStrictEqual({
    ok: true,
    value: { status: "assigned", title: "新", assignee: "A" },
  });
  expect(renameTicket({ status: "closed", title: "a", resolution: "b" }, " ")).toStrictEqual({
    ok: false,
    error: "編集不可",
  });
  expect(renameTicket({ status: "open", title: "a" }, "")).toStrictEqual({
    ok: false,
    error: "題名なし",
  });
  expectTypeOf(renameTicket).toEqualTypeOf<
    (ticket: Ticket, title: string) => { ok: true; value: Ticket } | { ok: false; error: string }
  >();
});
