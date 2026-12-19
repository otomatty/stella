// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { success, type Result } from "../src/q05-01-success";
test("問1 success", () => {
  expect(success(3)).toEqual({ ok: true, value: 3 });
  expectTypeOf(success).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(success).returns.toEqualTypeOf<Result>();
});

test("0も成功の値", () => {
  expect(success(0)).toStrictEqual({ ok: true, value: 0 });
  expect(success(-1.5)).toStrictEqual({ ok: true, value: -1.5 });
});
