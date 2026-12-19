// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isPlainObject, sumPorts } from "../src/q06-19-is-plain-object";
test("問19 isPlainObject", () => {
  expect(isPlainObject({})).toBe(true);
  expect(isPlainObject([])).toBe(false);
  expect(isPlainObject(null)).toBe(false);
  expect(isPlainObject("a")).toBe(false);
  expectTypeOf(isPlainObject).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(isPlainObject).returns.toEqualTypeOf<boolean>();
});

test("sumPorts の確認", () => {
  expect(sumPorts([{ port: 80 }, null, [], { port: "20" }, { port: 1 }, { port: 65536 }])).toBe(81);
  expect(sumPorts([{}, false, { port: -1 }, { port: 1.2 }])).toBe(0);
  expect(sumPorts([])).toBe(0);
  expectTypeOf(sumPorts).toEqualTypeOf<(values: readonly unknown[]) => number>();
  expect(sumPorts([Object.assign([1], { port: 123 })])).toBe(0);
});
