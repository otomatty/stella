// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isMissing, fieldStatus } from "../src/q03-11-is-missing";
test("問11 isMissing", () => {
  expect(isMissing(null)).toBe(true);
  expect(isMissing(undefined)).toBe(true);
  expect(isMissing("")).toBe(false);
  expectTypeOf(isMissing).parameters.toEqualTypeOf<[string | null | undefined]>();
  expectTypeOf(isMissing).returns.toEqualTypeOf<boolean>();
});

test("fieldStatus の確認", () => {
  expect(fieldStatus(null)).toBe("未入力");
  expect(fieldStatus(undefined)).toBe("未入力");
  expect(fieldStatus(" ")).toBe("空欄");
  expect(fieldStatus(" 0 ")).toBe("記入済み");
  expectTypeOf(fieldStatus).toEqualTypeOf<
    (value: string | null | undefined) => "未入力" | "空欄" | "記入済み"
  >();
});
