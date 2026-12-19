// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { wrapError, withLabels } from "../src/q04-13-wrap-error";
test("問13 wrapError", () => {
  const original = new TypeError("型");
  const wrapped = wrapError(original, "保存できません");
  expect(wrapped.message).toBe("保存できません");
  expect(wrapped.cause).toBe(original);
  expectTypeOf(wrapError).parameters.toEqualTypeOf<[unknown, string]>();
  expectTypeOf(wrapError).returns.toEqualTypeOf<Error>();
});

test("withLabels の確認", () => {
  expectTypeOf(withLabels).toEqualTypeOf<(reason: unknown, labels: readonly string[]) => unknown>();
  const cause = new TypeError("元");
  const result = withLabels(cause, ["処理", "保存"]);
  expect(result).toMatchObject({ message: "保存", cause: { message: "処理", cause } });
  expect(withLabels(cause, [])).toBe(cause);
  expect(wrapError(0, "空").cause).toBe(0);
});
