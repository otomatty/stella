// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { countUnfinished, type Ticket, finishMine } from "../src/q08-20-count-unfinished";
test("問20 countUnfinished", () => {
  expect(
    countUnfinished([
      { status: "open", title: "a" },
      { status: "assigned", title: "b", assignee: "山田" },
      { status: "closed", title: "c", resolution: "修正" },
    ]),
  ).toBe(2);
  expect(countUnfinished([])).toBe(0);
  expectTypeOf(countUnfinished).parameters.toEqualTypeOf<[readonly Ticket[]]>();
  expectTypeOf(countUnfinished).returns.toEqualTypeOf<number>();
});

test("finishMine の確認", () => {
  expect(
    finishMine(
      [
        { status: "assigned", title: "a", assignee: "山" },
        { status: "open", title: "b" },
      ],
      "山",
      " 済 ",
    ),
  ).toStrictEqual({
    ok: true,
    tickets: [
      { status: "closed", title: "a", resolution: "済" },
      { status: "open", title: "b" },
    ],
    left: 1,
  });
  expect(finishMine([], "山", " ")).toStrictEqual({ ok: false, error: "空欄" });
  expect(
    finishMine([{ status: "assigned", title: "A", assignee: "海" }], "山", "済"),
  ).toStrictEqual({ ok: false, error: "担当なし" });
  expectTypeOf(finishMine).toEqualTypeOf<
    (
      rows: readonly Ticket[],
      me: string,
      resolution: string,
    ) => { ok: true; tickets: Ticket[]; left: number } | { ok: false; error: "空欄" | "担当なし" }
  >();
  const a = Object.freeze({ status: "assigned", title: "X", assignee: "A" } as const);
  const b = Object.freeze({ status: "closed", title: "B", resolution: "前" } as const);
  expect(finishMine(Object.freeze([a, b, a]), "A", "後")).toStrictEqual({
    ok: true,
    tickets: [
      { status: "closed", title: "X", resolution: "後" },
      b,
      { status: "closed", title: "X", resolution: "後" },
    ],
    left: 0,
  });
});
