// このファイルは書き換えないでください
import source from "../src/q07-14-max-by.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { maxBy } from "../src/q07-14-max-by";
test("問14 maxBy", () => {
  expect(maxBy(["a", "bcd", "ef"], (w) => w.length)).toBe("bcd");
  expect(maxBy([], (w) => w.length)).toBeUndefined();
  expectTypeOf(maxBy).parameters.toEqualTypeOf<[readonly string[], (w: string) => number]>();
  expectTypeOf(maxBy).returns.toEqualTypeOf<string | undefined>();
});

test("短い語の方が高得点の場合と同点", () => {
  const seen: string[] = [];
  expect(
    maxBy(["long", "b", "a"], (s) => {
      seen.push(s);
      return -s.length;
    }),
  ).toBe("b");
  expect(seen).toStrictEqual(["long", "b", "a"]);
  expect(maxBy(["aa", "bb"], (s) => (s === "bb" ? 9 : 1))).toBe("bb");
  expect(maxBy(["a", "b"], () => -Infinity)).toBe("a");
});

test("繰り返しの中でコールバックを呼ぶ", () => {
  const fn = declaration(source, "maxBy");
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
