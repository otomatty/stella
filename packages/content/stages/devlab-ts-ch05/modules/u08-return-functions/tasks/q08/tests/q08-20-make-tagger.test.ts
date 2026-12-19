// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { makeTagger, makeFeed } from "../src/q08-20-make-tagger";
test("問20 makeTagger", () => {
  expect(makeTagger("b")("太字")).toBe("<b>太字</b>");
  expectTypeOf(makeTagger).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(makeTagger).returns.toEqualTypeOf<(text: string) => string>();
});

test("makeFeed の確認", () => {
  expectTypeOf(makeFeed).toEqualTypeOf<
    (
      options: { tag: string; limit?: number },
      format: (text: string) => string,
    ) => (...texts: string[]) => string[]
  >();
  const calls: string[] = [];
  const a = makeFeed({ tag: "b", limit: 2 }, (s) => {
    calls.push(s);
    return s.toUpperCase();
  });
  const b = makeFeed({ tag: "i" }, (s) => s);
  const first = a(" x ", " ", "y");
  expect(first).toStrictEqual(["<b>X</b>", "<b>Y</b>"]);
  expect(a("z")).toStrictEqual(["<b>Y</b>", "<b>Z</b>"]);
  first.push("変更");
  expect(a()).toStrictEqual(["<b>Y</b>", "<b>Z</b>"]);
  expect(b("a", "b", "c", "d")).toStrictEqual(["<i>b</i>", "<i>c</i>", "<i>d</i>"]);
  expect(calls).toStrictEqual(["x", "y", "z"]);
  expect(makeFeed({ tag: "p", limit: 0 }, (s) => s)("a")).toStrictEqual([]);
});
