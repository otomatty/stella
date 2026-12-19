// このファイルは書き換えないでください
import source from "../src/q07-04-http-status.ts?raw";
import { constLiteral } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { HTTP_STATUS, statusCode } from "../src/q07-04-http-status";
test("問4 HTTP_STATUS", () => {
  expect(HTTP_STATUS).toEqual({ ok: 200, notFound: 404 });
  expectTypeOf<typeof HTTP_STATUS>().toEqualTypeOf<{ readonly ok: 200; readonly notFound: 404 }>();
});

test("statusCode の確認", () => {
  expect(statusCode(true)).toBe(200);
  expect(statusCode(false)).toBe(404);
  expectTypeOf(statusCode).toEqualTypeOf<(found: boolean) => 200 | 404>();
});

test("指定の定数を as const で宣言する", () => {
  expect(constLiteral(source, "HTTP_STATUS")).toBe(true);
});
