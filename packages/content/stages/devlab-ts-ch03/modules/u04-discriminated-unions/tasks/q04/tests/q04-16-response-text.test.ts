// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { responseText, type ApiResponse, readResponse } from "../src/q04-16-response-text";
test("問16 responseText", () => {
  expectTypeOf<ApiResponse>().toEqualTypeOf<
    { ok: true; data: string } | { ok: false; status: number }
  >();
  expect(responseText({ ok: true, data: "こんにちは" })).toBe("こんにちは");
  expect(responseText({ ok: false, status: 404 })).toBe("エラー 404");
  expectTypeOf(responseText).parameters.toEqualTypeOf<[ApiResponse]>();
  expectTypeOf(responseText).returns.toEqualTypeOf<string>();
});

test("readResponse の確認", () => {
  expect(
    readResponse([
      { ok: false, status: 500 },
      { ok: true, data: "" },
      { ok: true, data: "後" },
    ]),
  ).toBe("");
  expect(
    readResponse([
      { ok: false, status: 500 },
      { ok: false, status: 403 },
    ]),
  ).toBe("エラー 403");
  expect(readResponse([])).toBe(null);
  expectTypeOf(readResponse).toEqualTypeOf<(log: readonly ApiResponse[]) => string | null>();
});
