// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { parseQuery, pageOf } from "../src/q08-11-parse-query";
test("問11 parseQuery", () => {
  expect(parseQuery("a=1&b=2")).toEqual({ a: "1", b: "2" });
  expect(parseQuery("flag&x=y")).toEqual({ flag: "", x: "y" });
  expect(parseQuery("")).toEqual({});
  expectTypeOf(parseQuery).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(parseQuery).returns.toEqualTypeOf<{ [key: string]: string }>();
});

test("parseQuery の境界と組み合わせ（1）", () => {
  expect(parseQuery("a=1&b&x=y=z")).toStrictEqual({ a: "1", b: "", x: "y=z" });
  expect(parseQuery("x=1&x=2")).toStrictEqual({ x: "2" });
});

test("parseQuery の境界と組み合わせ（2）", () => {
  expect(parseQuery("__proto__=x&a=&x=y=z")).toStrictEqual({ ["__proto__"]: "x", a: "", x: "y=z" });
});

test("pageOf の確認", () => {
  expect(pageOf("page=3&page=02")).toBe(2);
  expect(pageOf("q=A")).toBe(1);
  expect(pageOf("page=100")).toBe(100);
  expect(() => pageOf("page=")).toThrow(RangeError);
  expect(() => pageOf("page=0")).toThrow(RangeError);
  expect(() => pageOf("page=1e1")).toThrow(RangeError);
  expect(() => pageOf("page=101")).toThrow(RangeError);
  expectTypeOf(pageOf).toEqualTypeOf<(text: string) => number>();
});
