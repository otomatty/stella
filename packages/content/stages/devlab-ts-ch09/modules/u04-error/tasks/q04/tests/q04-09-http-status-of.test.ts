// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { httpStatusOf, HttpError, NotFoundError, httpCodes } from "../src/q04-09-http-status-of";
test("問9 httpStatusOf", () => {
  expect(httpStatusOf(new HttpError(500, "サーバーエラー"))).toBe(500);
  expect(httpStatusOf(new NotFoundError("ユーザー"))).toBe(404);
  expect(httpStatusOf(new Error("x"))).toBeUndefined();
  expectTypeOf(httpStatusOf).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(httpStatusOf).returns.toEqualTypeOf<number | undefined>();
});

test("httpCodes の確認", () => {
  expect(
    httpCodes([
      new HttpError(503, "x"),
      new NotFoundError("本"),
      { status: 418 },
      new HttpError(503, "y"),
    ]),
  ).toStrictEqual([503, 404]);
  expect(httpCodes([new Error("失敗")])).toStrictEqual([]);
  expectTypeOf(httpCodes).toEqualTypeOf<(errors: readonly unknown[]) => number[]>();
});
