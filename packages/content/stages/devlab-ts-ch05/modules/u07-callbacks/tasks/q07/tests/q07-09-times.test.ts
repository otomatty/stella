// このファイルは書き換えないでください
import source from "../src/q07-09-times.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { times, buildSequence } from "../src/q07-09-times";
test("問9 times", () => {
  const calls: number[] = [];
  times(3, (i) => {
    calls.push(i);
  });
  expect(calls).toEqual([0, 1, 2]);
  expectTypeOf(times).parameters.toEqualTypeOf<[number, (i: number) => void]>();
  expectTypeOf(times).returns.toBeVoid();
});

test("境界と組み合わせ", () => {
  const log: number[] = [];
  times(0, () => {
    log.push(-1);
  });
  times(3, (i) => {
    log.push(i * i);
  });
  expect(log).toStrictEqual([0, 1, 4]);
});

test("buildSequence の確認", () => {
  expect(buildSequence(3, (i) => i * i)).toStrictEqual([0, 1, 4]);
  expect(buildSequence(0, () => 1)).toStrictEqual([]);
  expect(buildSequence(2, (i) => -1 - i)).toStrictEqual([-1, -2]);
  expectTypeOf(buildSequence).toEqualTypeOf<(n: number, fn: (i: number) => number) => number[]>();
});

test("繰り返しの中でコールバックを呼ぶ", () => {
  const fn = declaration(source, "times");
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
