// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { allOk, type Result, batchStatus } from "../src/q05-18-all-ok";
test("問18 allOk", () => {
  expect(
    allOk([
      { ok: true, value: 1 },
      { ok: true, value: 2 },
    ]),
  ).toBe(true);
  expect(
    allOk([
      { ok: true, value: 1 },
      { ok: false, error: "x" },
    ]),
  ).toBe(false);
  expect(allOk([])).toBe(true);
  expectTypeOf(allOk).parameters.toEqualTypeOf<[readonly Result[]]>();
  expectTypeOf(allOk).returns.toEqualTypeOf<boolean>();
});

test("batchStatus の確認", () => {
  expect(batchStatus([])).toBe("空");
  expect(batchStatus([{ ok: true, value: 0 }])).toBe("完了");
  expect(
    batchStatus([
      { ok: false, error: "x" },
      { ok: true, value: 2 },
    ]),
  ).toBe("一部失敗");
  expect(batchStatus([{ ok: false, error: "" }])).toBe("全件失敗");
  expectTypeOf(batchStatus).toEqualTypeOf<
    (results: readonly Result[]) => "空" | "完了" | "一部失敗" | "全件失敗"
  >();
});
