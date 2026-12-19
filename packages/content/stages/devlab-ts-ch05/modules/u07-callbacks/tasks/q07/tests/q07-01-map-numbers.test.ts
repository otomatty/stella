// このファイルは書き換えないでください
import source from "../src/q07-01-map-numbers.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { mapNumbers } from "../src/q07-01-map-numbers";
test("問1 mapNumbers", () => {
  expect(mapNumbers([1, 2], (n) => n * 10)).toEqual([10, 20]);
  expectTypeOf(mapNumbers).parameters.toEqualTypeOf<[readonly number[], (n: number) => number]>();
  expectTypeOf(mapNumbers).returns.toEqualTypeOf<number[]>();
});

test("境界と組み合わせ", () => {
  const calls: number[] = [];
  expect(
    mapNumbers(Object.freeze([3, -1, 3]), (n) => {
      calls.push(n);
      return n - 2;
    }),
  ).toStrictEqual([1, -3, 1]);
  expect(calls).toStrictEqual([3, -1, 3]);
});

test("繰り返しの中でコールバックを呼ぶ", () => {
  const fn = declaration(source, "mapNumbers");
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
