// このファイルは書き換えないでください
import source from "../src/q07-06-every-match.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { everyMatch } from "../src/q07-06-every-match";
test("問6 everyMatch", () => {
  expect(everyMatch([2, 4], (n) => n % 2 === 0)).toBe(true);
  expect(everyMatch([2, 3], (n) => n % 2 === 0)).toBe(false);
  expect(everyMatch([], () => false)).toBe(true);
  expectTypeOf(everyMatch).parameters.toEqualTypeOf<[readonly number[], (n: number) => boolean]>();
  expectTypeOf(everyMatch).returns.toEqualTypeOf<boolean>();
});

test("判定が決まったところで終了する", () => {
  const visited: number[] = [];
  expect(
    everyMatch([2, 0, 4], (n) => {
      visited.push(n);
      return n !== 0;
    }),
  ).toBe(false);
  expect(visited).toStrictEqual([2, 0]);
});

test("繰り返しの中でコールバックを呼ぶ", () => {
  const fn = declaration(source, "everyMatch");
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
