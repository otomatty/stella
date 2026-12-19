// このファイルは書き換えないでください
import source from "../src/q07-03-each-with-index.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { eachWithIndex } from "../src/q07-03-each-with-index";
test("問3 eachWithIndex", () => {
  const calls: string[] = [];
  eachWithIndex(["a", "b"], (item, index) => {
    calls.push(`${index}:${item}`);
  });
  expect(calls).toEqual(["0:a", "1:b"]);
  expectTypeOf(eachWithIndex).parameters.toEqualTypeOf<
    [readonly string[], (item: string, index: number) => void]
  >();
  expectTypeOf(eachWithIndex).returns.toBeVoid();
});

test("境界と組み合わせ", () => {
  const rows: string[] = [];
  eachWithIndex(["x", "x"], (s, i) => {
    rows.push(`${s}:${i * 2}`);
  });
  eachWithIndex([], () => {
    rows.push("余分");
  });
  expect(rows).toStrictEqual(["x:0", "x:2"]);
});

test("繰り返しの中でコールバックを呼ぶ", () => {
  const fn = declaration(source, "eachWithIndex");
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
