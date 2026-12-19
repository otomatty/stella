// このファイルは書き換えないでください
import source from "../src/q07-13-sum-by.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { sumBy, groupScores } from "../src/q07-13-sum-by";
test("問13 sumBy", () => {
  expect(sumBy(["a", "bcd"], (w) => w.length)).toBe(4);
  expectTypeOf(sumBy).parameters.toEqualTypeOf<[readonly string[], (w: string) => number]>();
  expectTypeOf(sumBy).returns.toEqualTypeOf<number>();
});

test("文字数と異なる値、負の値、空配列", () => {
  const seen: string[] = [];
  expect(
    sumBy(Object.freeze(["aa", "b", "aa"]), (s) => {
      seen.push(s);
      return s === "aa" ? -2 : 10;
    }),
  ).toBe(6);
  expect(seen).toStrictEqual(["aa", "b", "aa"]);
  expect(sumBy(["cat", "dog"], (s) => s.length * 2)).toBe(12);
  expect(sumBy([], () => 99)).toBe(0);
});

test("groupScores の確認", () => {
  expect(groupScores([["a", "b"], [], ["b"]], (w) => (w === "a" ? 1 : -1))).toStrictEqual([0, -1]);
  expect(groupScores([[], ["abc", ""]], (w) => w.length)).toStrictEqual([3]);
  expect(groupScores([], () => 10)).toStrictEqual([]);
  expectTypeOf(groupScores).toEqualTypeOf<
    (groups: readonly (readonly string[])[], fn: (word: string) => number) => number[]
  >();
  const calls: string[] = [];
  expect(
    groupScores([["A", "A"], [], ["B"]], (w) => {
      calls.push(w);
      return 2;
    }),
  ).toStrictEqual([4, 2]);
  expect(calls).toStrictEqual(["A", "A", "B"]);
});

test("繰り返しの中でコールバックを呼ぶ", () => {
  const fn = declaration(source, "sumBy");
  const params = fn.params.flatMap((p) => (p.type === "Identifier" ? [p.name] : []));
  const loops = [...nodes(fn.body, "ForStatement"), ...nodes(fn.body, "ForOfStatement")];
  expect(
    loops.some((loop) =>
      nodes(loop.body, "CallExpression").some((call) =>
        nodes(call.callee, "Identifier").some(
          (id) => id === call.callee && params.some((name) => name === id.name),
        ),
      ),
    ),
  ).toBe(true);
  const methods = nodes(fn.body, "MemberExpression")
    .flatMap((m) => nodes(m.property, "Identifier"))
    .map((i) => String(i.name));
  expect(
    methods.filter((key) =>
      ["map", "filter", "find", "some", "every", "reduce", "forEach"].includes(key),
    ),
  ).toEqual([]);
});
