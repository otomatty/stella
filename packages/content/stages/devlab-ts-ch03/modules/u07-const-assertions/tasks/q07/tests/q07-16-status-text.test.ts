// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { STATUS_TEXT, statusText, type Status, taskLabels } from "../src/q07-16-status-text";
test("問16 statusText", () => {
  expect(STATUS_TEXT).toEqual({ todo: "未着手", doing: "作業中", done: "完了" });
  expect(statusText("doing")).toBe("作業中");
  expectTypeOf(statusText).parameters.toEqualTypeOf<[Status]>();
  expectTypeOf(statusText).returns.toEqualTypeOf<"未着手" | "作業中" | "完了">();
});

test("taskLabels の確認", () => {
  expect(
    taskLabels([
      { title: " 企画 ", status: "doing" },
      { title: "試験", status: "done" },
    ]),
  ).toStrictEqual(["【作業中】企画", "【完了】試験"]);
  expect(
    taskLabels([
      { title: " ", status: "todo" },
      { title: "作成", status: null },
    ]),
  ).toStrictEqual([]);
  expect(taskLabels([{ title: "A", status: "todo" }])).toStrictEqual(["【未着手】A"]);
  expectTypeOf(taskLabels).toEqualTypeOf<
    (rows: readonly { title: string; status: Status | null }[]) => string[]
  >();
});
