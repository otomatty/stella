// このファイルは書き換えないでください
import source from "../src/q07-05-some-match.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { someMatch } from "../src/q07-05-some-match";
test("問5 someMatch", () => {
  expect(someMatch([1, 3], (n) => n > 2)).toBe(true);
  expect(someMatch([1, 2], (n) => n > 2)).toBe(false);
  expectTypeOf(someMatch).parameters.toEqualTypeOf<[readonly number[], (n: number) => boolean]>();
  expectTypeOf(someMatch).returns.toEqualTypeOf<boolean>();
});

test("判定が決まったところで終了する", () => {
  const visited: number[] = [];
  expect(
    someMatch([2, 0, 4], (n) => {
      visited.push(n);
      return n === 0;
    }),
  ).toBe(true);
  expect(visited).toStrictEqual([2, 0]);
});

test("繰り返しの中でコールバックを呼ぶ", () => {
  const fn = declaration(source, "someMatch");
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
