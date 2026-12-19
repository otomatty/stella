// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { TextBuffer } from "../src/q01-15-text-buffer";

test("問15 TextBuffer", () => {
  const b = new TextBuffer();
  b.append("ab");
  b.append("c");
  expect(b.text).toBe("abc");
  expect(b.length()).toBe(3);
  b.clear();
  expect(b.length()).toBe(0);
  expectTypeOf<TextBuffer["append"]>().toEqualTypeOf<(s: string) => void>();
  expectTypeOf<TextBuffer["clear"]>().toEqualTypeOf<() => void>();
  expectTypeOf<TextBuffer["length"]>().toEqualTypeOf<() => number>();
});

test("状態の変化と境界", () => {
  const a = new TextBuffer();
  a.append(" a, ");
  a.append(",b ");
  expect(a.flush()).toStrictEqual(["a", "b"]);
  expect(a.length()).toBe(0);
  expect(a.flush()).toStrictEqual([]);
  a.append("p/q");
  expect(a.flush("/")).toStrictEqual(["p", "q"]);
});
