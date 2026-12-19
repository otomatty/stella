// このファイルは書き換えないでください
import source from "../src/q03-03-longest-word.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { longestWord } from "../src/q03-03-longest-word";
test("問3 longestWord", () => {
  expect(longestWord(["a", "abc", "ab"])).toBe("abc");
  expect(longestWord(["ab", "cd"])).toBe("ab");
  expect(longestWord([])).toBe("");
  expectTypeOf(longestWord).parameters.toEqualTypeOf<[readonly string[]]>();
  expectTypeOf(longestWord).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(longestWord(["ab", "cd", "a"])).toBe("ab");
});

test("指定した繰り返しで処理する", () => {
  for (const name of ["longestWord"]) {
    const body = declaration(source, name).body;
    expect(
      ["ForStatement", "ForOfStatement"].some((kind) => nodes(body, kind).length > 0),
      name,
    ).toBe(true);
    const shortcuts = nodes(body, "MemberExpression").some((x) =>
      nodes(x.property, "Identifier").some((p) =>
        ["map", "filter", "reduce", "forEach"].includes(String(p.name)),
      ),
    );
    expect(shortcuts, name).toBe(false);
  }
});
