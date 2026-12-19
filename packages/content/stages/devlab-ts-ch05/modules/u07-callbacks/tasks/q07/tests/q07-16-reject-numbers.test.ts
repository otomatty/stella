// このファイルは書き換えないでください
import source from "../src/q07-16-reject-numbers.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { rejectNumbers, rejectAndMap } from "../src/q07-16-reject-numbers";
test("問16 rejectNumbers", () => {
  expect(rejectNumbers([1, 2, 3], (n) => n === 2)).toEqual([1, 3]);
  expectTypeOf(rejectNumbers).parameters.toEqualTypeOf<
    [readonly number[], (n: number) => boolean]
  >();
  expectTypeOf(rejectNumbers).returns.toEqualTypeOf<number[]>();
});

test("rejectAndMap の確認", () => {
  expect(
    rejectAndMap(
      [-1, 0, 2],
      (n) => n < 0,
      (n) => n + 2,
    ),
  ).toStrictEqual([2, 4]);
  expect(
    rejectAndMap(
      [1, 2],
      (n) => n === 1,
      (n) => -n,
    ),
  ).toStrictEqual([-2]);
  expect(
    rejectAndMap(
      [],
      () => true,
      (n) => n,
    ),
  ).toStrictEqual([]);
  expectTypeOf(rejectAndMap).toEqualTypeOf<
    (
      values: readonly number[],
      reject: (n: number) => boolean,
      transform: (n: number) => number,
    ) => number[]
  >();
  const calls: number[] = [];
  expect(
    rejectAndMap(
      [2, 4, 5],
      (n) => n === 4,
      (n) => {
        calls.push(n);
        return n;
      },
    ),
  ).toStrictEqual([2, 5]);
  expect(calls).toStrictEqual([2, 5]);
});

test("繰り返しの中でコールバックを呼ぶ", () => {
  const fn = declaration(source, "rejectNumbers");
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
