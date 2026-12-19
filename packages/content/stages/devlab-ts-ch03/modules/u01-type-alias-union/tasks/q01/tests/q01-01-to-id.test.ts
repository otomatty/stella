// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { toId } from "../src/q01-01-to-id";
test("問1 toId", () => {
  expect(toId(42)).toBe("42");
  expect(toId("a-1")).toBe("a-1");
  expectTypeOf(toId).parameters.toEqualTypeOf<[string | number]>();
  expectTypeOf(toId).returns.toEqualTypeOf<string>();
});

test("0と文字列の先頭の0を区別する", () => {
  expect(toId(0)).toBe("0");
  expect(toId("007")).toBe("007");
});
