// このファイルは書き換えないでください
import source from "../src/q07-08-find-index-where.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { findIndexWhere } from "../src/q07-08-find-index-where";
test("問8 findIndexWhere", () => {
  expect(findIndexWhere(["a", "bb"], (s) => s.length === 2)).toBe(1);
  expect(findIndexWhere(["a"], (s) => s.length === 2)).toBe(-1);
  expectTypeOf(findIndexWhere).parameters.toEqualTypeOf<
    [readonly string[], (s: string) => boolean]
  >();
  expectTypeOf(findIndexWhere).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(findIndexWhere(["xx", "bb", "aa"], (s) => s.includes("b"))).toBe(1);
  expect(findIndexWhere(["a", "a"], () => true)).toBe(0);
});

test("繰り返しの中でコールバックを呼ぶ", () => {
  const fn = declaration(source, "findIndexWhere");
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
