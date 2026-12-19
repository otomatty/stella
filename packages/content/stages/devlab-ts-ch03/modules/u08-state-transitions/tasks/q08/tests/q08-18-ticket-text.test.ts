// このファイルは書き換えないでください
import source from "../src/q08-18-ticket-text.ts?raw";
import { constLiteral, declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { ticketText, type Ticket, myWork, TICKET_LABELS } from "../src/q08-18-ticket-text";
test("問18 ticketText", () => {
  expect(ticketText({ status: "open", title: "バグ" })).toBe("[未対応] バグ");
  expect(ticketText({ status: "assigned", title: "バグ", assignee: "山田" })).toBe(
    "[担当: 山田] バグ",
  );
  expect(ticketText({ status: "closed", title: "バグ", resolution: "修正済み" })).toBe(
    "[完了: 修正済み] バグ",
  );
  expectTypeOf(ticketText).parameters.toEqualTypeOf<[Ticket]>();
  expectTypeOf(ticketText).returns.toEqualTypeOf<string>();
});

test("myWork の確認", () => {
  expect(
    myWork(
      [
        { id: 1, status: "assigned", title: "A", assignee: "山" },
        { id: "1", status: "open", title: "B" },
        { id: 1, status: "open", title: "C" },
      ],
      "海",
    ),
  ).toStrictEqual(["[未対応] B"]);
  expect(myWork([{ id: 2, status: "assigned", title: "月", assignee: "海" }], "海")).toStrictEqual([
    "[担当: 海] 月",
  ]);
  expect(myWork([{ id: 1, status: "closed", title: "X", resolution: "済" }], "海")).toStrictEqual(
    [],
  );
  expectTypeOf(myWork).toEqualTypeOf<
    (rows: readonly (Ticket & { id: number | string })[], me: string) => string[]
  >();
});

test("表示名の表をリテラル型のまま保持する", () => {
  expect(TICKET_LABELS).toStrictEqual({ open: "未対応", assigned: "担当", closed: "完了" });
  expectTypeOf(TICKET_LABELS).toEqualTypeOf<{
    readonly open: "未対応";
    readonly assigned: "担当";
    readonly closed: "完了";
  }>();
});

test("表示名の定数を as const で宣言して使う", () => {
  expect(constLiteral(source, "TICKET_LABELS")).toBe(true);
  expect(
    nodes(declaration(source, "ticketText").body, "Identifier").some(
      (i) => i.name === "TICKET_LABELS",
    ),
  ).toBe(true);
});
