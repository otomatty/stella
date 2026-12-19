// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { clearAll } from "../src/q02-03-clear-all";
test("問3 clearAll", () => {
  const items = ["a", "b"];
  clearAll(items);
  expect(items).toEqual([]);
  expectTypeOf(clearAll).parameters.toEqualTypeOf<[string[]]>();
  expectTypeOf(clearAll).returns.toBeVoid();
});

test("空にした配列をもう一度空にする", () => {
  const values = ["", "a", "a"];
  clearAll(values);
  clearAll(values);
  expect(values).toHaveLength(0);
});
