import source from "../src/q07-as-const.ts?raw";
import { constLiteral } from "./syntax";
import { describe, expect, expectTypeOf, test } from "vitest";
import {
  STATUSES,
  STATUS_LABELS,
  type Status,
  labelOf,
  nextStatus,
  advance,
} from "../src/q07-as-const";

describe("STATUSES", () => {
  test("as const で、中身が型に残る", () => {
    expectTypeOf<typeof STATUSES>().toEqualTypeOf<readonly ["todo", "doing", "done"]>();
    expectTypeOf<Status>().toEqualTypeOf<"todo" | "doing" | "done">();
  });
});

describe("nextStatus", () => {
  test("1つ先のステータスを返す。done は done のまま", () => {
    expect(nextStatus("todo")).toBe("doing");
    expect(nextStatus("doing")).toBe("done");
    expect(nextStatus("done")).toBe("done");
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(nextStatus).parameters.toEqualTypeOf<[Status]>();
    expectTypeOf(nextStatus).returns.toEqualTypeOf<Status>();
  });
});

describe("STATUS_LABELS", () => {
  test("値と型", () => {
    expect(STATUS_LABELS).toEqual({ todo: "未着手", doing: "作業中", done: "完了" });
    expectTypeOf<typeof STATUS_LABELS>().toEqualTypeOf<{
      readonly todo: "未着手";
      readonly doing: "作業中";
      readonly done: "完了";
    }>();
  });
});

describe("labelOf", () => {
  test("表示名を返す", () => {
    expect(labelOf("todo")).toBe("未着手");
    expect(labelOf("done")).toBe("完了");
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(labelOf).parameters.toEqualTypeOf<[Status]>();
    expectTypeOf(labelOf).returns.toEqualTypeOf<"未着手" | "作業中" | "完了">();
  });
});

test("advance の確認", () => {
  expect(
    advance([
      { id: 1, status: "todo" },
      { id: 2, status: "doing" },
      { id: 3, status: "done" },
    ]),
  ).toStrictEqual({ labels: ["#1 作業中", "#2 完了", "#3 完了"], newlyDone: [2] });
  expect(advance([{ id: 0, status: "doing", locked: true }])).toStrictEqual({
    labels: ["#0 作業中"],
    newlyDone: [],
  });
  expect(advance([])).toStrictEqual({ labels: [], newlyDone: [] });
  expectTypeOf(advance).toEqualTypeOf<
    (rows: readonly ({ id: number } & { status: Status; locked?: boolean })[]) => {
      labels: string[];
      newlyDone: number[];
    }
  >();
});

test("指定の定数を as const で宣言する", () => {
  expect(constLiteral(source, "STATUSES")).toBe(true);
  expect(constLiteral(source, "STATUS_LABELS")).toBe(true);
});
