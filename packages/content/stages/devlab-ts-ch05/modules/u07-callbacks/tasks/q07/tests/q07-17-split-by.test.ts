// このファイルは書き換えないでください
import source from "../src/q07-17-split-by.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { splitBy, groupTotals } from "../src/q07-17-split-by";
test("問17 splitBy", () => {
  expect(splitBy([1, 2, 3], (n) => n > 1)).toEqual([[2, 3], [1]]);
  expectTypeOf(splitBy).parameters.toEqualTypeOf<[readonly number[], (n: number) => boolean]>();
  expectTypeOf(splitBy).returns.toEqualTypeOf<[number[], number[]]>();
});

test("境界と組み合わせ", () => {
  const seen: number[] = [];
  expect(
    splitBy(Object.freeze([3, 2, 1, 0]), (n) => {
      seen.push(n);
      return n % 2 === 0;
    }),
  ).toStrictEqual([
    [2, 0],
    [3, 1],
  ]);
  expect(seen).toStrictEqual([3, 2, 1, 0]);
  expect(splitBy([], () => true)).toStrictEqual([[], []]);
});

test("groupTotals の確認", () => {
  expect(groupTotals((n) => n >= 0, [1, -2], [3, -4])).toStrictEqual([4, -6]);
  expect(groupTotals((n) => n % 2 === 0, [2, 3, 5])).toStrictEqual([2, 8]);
  expect(groupTotals(() => true)).toStrictEqual([0, 0]);
  expectTypeOf(groupTotals).toEqualTypeOf<
    (test: (n: number) => boolean, ...groups: (readonly number[])[]) => [number, number]
  >();
});

test("繰り返しの中でコールバックを呼ぶ", () => {
  const fn = declaration(source, "splitBy");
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
