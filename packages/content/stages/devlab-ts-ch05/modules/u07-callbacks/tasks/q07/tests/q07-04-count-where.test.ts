// このファイルは書き換えないでください
import source from "../src/q07-04-count-where.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { countWhere } from "../src/q07-04-count-where";
test("問4 countWhere", () => {
  expect(countWhere(["a", "bb", "ccc"], (s) => s.length > 1)).toBe(2);
  expectTypeOf(countWhere).parameters.toEqualTypeOf<[readonly string[], (s: string) => boolean]>();
  expectTypeOf(countWhere).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(countWhere(["ab", "xy", "yx"], (w) => w.startsWith("y"))).toBe(1);
  expect(countWhere(["a", "a"], () => false)).toBe(0);
});

test("繰り返しの中でコールバックを呼ぶ", () => {
  const fn = declaration(source, "countWhere");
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
