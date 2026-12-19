// このファイルは書き換えないでください
import source from "../src/q07-10-reduce-numbers.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { reduceNumbers, sumSelected } from "../src/q07-10-reduce-numbers";
test("問10 reduceNumbers", () => {
  expect(reduceNumbers([1, 2, 3], (acc, n) => acc + n, 0)).toBe(6);
  expect(reduceNumbers([2, 3], (acc, n) => acc * n, 1)).toBe(6);
  expectTypeOf(reduceNumbers).parameters.toEqualTypeOf<
    [readonly number[], (acc: number, n: number) => number, number]
  >();
  expectTypeOf(reduceNumbers).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(reduceNumbers([1, 2, 3], (a, b) => a - b, 20)).toBe(14);
  expect(reduceNumbers([], (a, b) => a * b, 42)).toBe(42);
});

test("sumSelected の確認", () => {
  expect(sumSelected([1, -2, 4], (n) => n > 0, 10)).toBe(15);
  expect(sumSelected([2, 3], (n) => n % 2 === 0, -1)).toBe(1);
  expect(sumSelected([], () => true, 7)).toBe(7);
  expectTypeOf(sumSelected).toEqualTypeOf<
    (numbers: readonly number[], keep: (n: number) => boolean, initial: number) => number
  >();
});

test("繰り返しの中でコールバックを呼ぶ", () => {
  const fn = declaration(source, "reduceNumbers");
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
