// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { TimeoutError } from "../src/q04-08-timeout-error";
test("問8 TimeoutError", () => {
  const error = new TimeoutError(500);
  expect(error).toBeInstanceOf(Error);
  expect(error.ms).toBe(500);
  expect(error.message).toBe("500ミリ秒でタイムアウトしました");
  expect(error.name).toBe("TimeoutError");
  expectTypeOf(TimeoutError).constructorParameters.toEqualTypeOf<[number]>();
});

test("境界と組み合わせ", () => {
  const error = new TimeoutError(0);
  expect(error).toBeInstanceOf(Error);
  expect(error.ms).toBe(0);
  expect(error.message).toBe("0ミリ秒でタイムアウトしました");
});
