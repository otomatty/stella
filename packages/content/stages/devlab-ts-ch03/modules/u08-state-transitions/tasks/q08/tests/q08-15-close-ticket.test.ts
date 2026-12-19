// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { closeTicket, type Ticket, tryClose } from "../src/q08-15-close-ticket";
test("問15 closeTicket", () => {
  expect(closeTicket({ status: "open", title: "バグ" }, "修正済み")).toEqual({
    status: "closed",
    title: "バグ",
    resolution: "修正済み",
  });
  expect(closeTicket({ status: "closed", title: "バグ", resolution: "重複" }, "修正済み")).toEqual({
    status: "closed",
    title: "バグ",
    resolution: "重複",
  });
  expectTypeOf(closeTicket).parameters.toEqualTypeOf<[Ticket, string]>();
  expectTypeOf(closeTicket).returns.toEqualTypeOf<Ticket>();
});

test("tryClose の確認", () => {
  expect(tryClose({ status: "assigned", title: "X", assignee: "海" }, " 修正 ")).toStrictEqual({
    ok: true,
    ticket: { status: "closed", title: "X", resolution: "修正" },
  });
  expect(tryClose({ status: "closed", title: "X", resolution: "a" }, " ")).toStrictEqual({
    ok: false,
    error: "完了済み",
  });
  expect(tryClose({ status: "open", title: "X" }, " ")).toStrictEqual({
    ok: false,
    error: "内容なし",
  });
  expectTypeOf(tryClose).toEqualTypeOf<
    (
      ticket: Ticket,
      resolution: string,
    ) => { ok: true; ticket: Ticket } | { ok: false; error: string }
  >();
});
