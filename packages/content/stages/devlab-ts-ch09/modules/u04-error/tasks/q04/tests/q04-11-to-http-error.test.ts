// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { toHttpError, NotFoundError, HttpError, httpErrors } from "../src/q04-11-to-http-error";
test("問11 toHttpError", () => {
  const notFound = toHttpError(404);
  expect(notFound).toBeInstanceOf(NotFoundError);
  expect(notFound.message).toBe("ページ が見つかりません");
  const serverError = toHttpError(500);
  expect(serverError).toBeInstanceOf(HttpError);
  expect(serverError).not.toBeInstanceOf(NotFoundError);
  expect(serverError.message).toBe("HTTP 500");
  expect(serverError.status).toBe(500);
  expectTypeOf(toHttpError).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(toHttpError).returns.toEqualTypeOf<HttpError>();
});

test("httpErrors の確認", () => {
  expectTypeOf(httpErrors).toEqualTypeOf<(codes: readonly number[]) => Map<number, HttpError>>();
  const out = httpErrors([399, 404, 400, 404, 599, 400.5, 600]);
  expect([...out.keys()]).toStrictEqual([404, 400, 599]);
  expect(out.get(404)).toBeInstanceOf(NotFoundError);
  expect(out.get(400)?.message).toBe("HTTP 400");
  expect(httpErrors([]).size).toBe(0);
});
