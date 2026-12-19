// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { errorCode, type Notice, uniqueCodes } from "../src/q04-11-error-code";
test("問11 errorCode", () => {
  expect(errorCode({ type: "error", message: "x", code: 404 })).toBe(404);
  expect(errorCode({ type: "info", message: "x" })).toBeUndefined();
  expectTypeOf(errorCode).parameters.toEqualTypeOf<[Notice]>();
  expectTypeOf(errorCode).returns.toEqualTypeOf<number | undefined>();
});

test("uniqueCodes の確認", () => {
  expect(
    uniqueCodes([
      { type: "error", message: "a", code: 0 },
      { type: "warning", level: 4, message: "b" },
      { type: "error", message: "c", code: 3 },
      { type: "error", message: "d", code: 0 },
    ]),
  ).toStrictEqual([0, 3]);
  expect(uniqueCodes([])).toStrictEqual([]);
  expectTypeOf(uniqueCodes).toEqualTypeOf<(notices: readonly Notice[]) => number[]>();
});
