// このファイルは書き換えないでください
import source from "../src/q07-07-find-number.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { findNumber, firstOr } from "../src/q07-07-find-number";
test("問7 findNumber", () => {
  expect(findNumber([1, 5, 8], (n) => n > 4)).toBe(5);
  expect(findNumber([1], (n) => n > 4)).toBeUndefined();
  expectTypeOf(findNumber).parameters.toEqualTypeOf<[readonly number[], (n: number) => boolean]>();
  expectTypeOf(findNumber).returns.toEqualTypeOf<number | undefined>();
});

test("判定が決まったところで終了する", () => {
  const visited: number[] = [];
  expect(
    findNumber([2, 0, 4], (n) => {
      visited.push(n);
      return n === 0;
    }),
  ).toBe(0);
  expect(visited).toStrictEqual([2, 0]);
});

test("firstOr の確認", () => {
  expect(firstOr([1, 0, -1], (n) => n <= 0, 8)).toBe(0);
  expect(firstOr([-1, -2], (n) => n > 0, 7)).toBe(7);
  expect(firstOr([], () => true, -1)).toBe(-1);
  expectTypeOf(firstOr).toEqualTypeOf<
    (numbers: readonly number[], predicate: (n: number) => boolean, fallback: number) => number
  >();
  const log: number[] = [];
  expect(
    firstOr(
      [3, 4, 5],
      (n) => {
        log.push(n);
        return n % 2 === 0;
      },
      -1,
    ),
  ).toBe(4);
  expect(log).toEqual([3, 4]);
});

test("繰り返しの中でコールバックを呼ぶ", () => {
  const fn = declaration(source, "findNumber");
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
