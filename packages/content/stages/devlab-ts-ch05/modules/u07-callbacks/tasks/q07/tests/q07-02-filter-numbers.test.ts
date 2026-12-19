// このファイルは書き換えないでください
import source from "../src/q07-02-filter-numbers.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { filterNumbers } from "../src/q07-02-filter-numbers";
test("問2 filterNumbers", () => {
  expect(filterNumbers([1, 2, 3, 4], (n) => n % 2 === 0)).toEqual([2, 4]);
  expectTypeOf(filterNumbers).parameters.toEqualTypeOf<
    [readonly number[], (n: number) => boolean]
  >();
  expectTypeOf(filterNumbers).returns.toEqualTypeOf<number[]>();
});

test("境界と組み合わせ", () => {
  expect(filterNumbers(Object.freeze([0, 1, 2, 3]), (n) => n > 1)).toStrictEqual([2, 3]);
  expect(filterNumbers([0, 1, 2], (n) => n === 0)).toStrictEqual([0]);
});

test("繰り返しの中でコールバックを呼ぶ", () => {
  const fn = declaration(source, "filterNumbers");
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
