// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { assignTicket, type Ticket, assignOpen } from "../src/q08-14-assign-ticket";
test("問14 assignTicket", () => {
  expect(assignTicket({ status: "open", title: "バグ" }, "山田")).toEqual({
    status: "assigned",
    title: "バグ",
    assignee: "山田",
  });
  expect(assignTicket({ status: "assigned", title: "バグ", assignee: "山田" }, "佐藤")).toEqual({
    status: "assigned",
    title: "バグ",
    assignee: "佐藤",
  });
  expect(assignTicket({ status: "closed", title: "バグ", resolution: "修正" }, "山田")).toEqual({
    status: "closed",
    title: "バグ",
    resolution: "修正",
  });
  expectTypeOf(assignTicket).parameters.toEqualTypeOf<[Ticket, string]>();
  expectTypeOf(assignTicket).returns.toEqualTypeOf<Ticket>();
});

test("状態を変更する場合と元のオブジェクトを返す場合", () => {
  const before = Object.freeze({ status: "assigned", title: "連絡", assignee: "花" });
  const unchanged = Object.freeze({ status: "closed", title: "記録", resolution: "完了" });
  expect(assignTicket(unchanged, "雪")).toBe(unchanged);
  expect(assignTicket(before, "雪")).toStrictEqual({
    status: "assigned",
    title: "連絡",
    assignee: "雪",
  });
});

test("assignOpen の確認", () => {
  expect(
    assignOpen(
      [
        { status: "open", title: "A" },
        { status: "assigned", title: "B", assignee: "山" },
      ],
      " 海 ",
    ),
  ).toStrictEqual([
    { status: "assigned", title: "A", assignee: "海" },
    { status: "assigned", title: "B", assignee: "山" },
  ]);
  expect(() => assignOpen([], " ")).toThrow(Error);
  expect(assignOpen([{ status: "closed", title: "C", resolution: "済" }], "川")).toStrictEqual([
    { status: "closed", title: "C", resolution: "済" },
  ]);
  expectTypeOf(assignOpen).toEqualTypeOf<(tickets: readonly Ticket[], name: string) => Ticket[]>();
});
