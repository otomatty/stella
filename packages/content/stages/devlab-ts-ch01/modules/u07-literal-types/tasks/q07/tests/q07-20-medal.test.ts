// このファイルは書き換えないでください
import source from "../src/q07-20-medal.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { medal, award } from "../src/q07-20-medal";
test("問20 medal", () => {
  expect(medal(1)).toBe("金");
  expect(medal(2)).toBe("銀");
  expect(medal(3)).toBe("銅");
  expect(medal(4)).toBe("なし");
  expectTypeOf(medal).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(medal).returns.toEqualTypeOf<"金" | "銀" | "銅" | "なし">();
});

test("award の確認", () => {
  expect(award(" A ", 1, 79, 80)).toBe("金");
  expect(award("B", 2, 100, 60)).toBe("銀");
  expect(award("C", 3, 80, 80)).toBe("銅");
  expect(award("D", 4, 100, 100)).toBe("参加");
  expect(award("E", 1, 78, 80)).toBe("参加");
  expect(award(" ", 2, 80, 80)).toBe("失格");
  expect(award("A", 0, 99, 99)).toBe("失格");
  expect(award("A", 1, 101, 79)).toBe("失格");
  expect(award("A", 1, 90, -1)).toBe("失格");
  expectTypeOf(award).toEqualTypeOf<
    (name: string, rank: number, a: number, b: number) => "金" | "銀" | "銅" | "参加" | "失格"
  >();
});

test("境界と組み合わせ", () => {
  expect(award("C", 3, 79, 80)).toBe("銅");
  expect(award("D", 4, 100, 101)).toBe("失格");
  expect(award("", 1, 100, 100)).toBe("失格");
});

test("引数と戻り値を明示する", () => {
  for (const name of ["medal", "award"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeTruthy();
    expect(
      fn.params.every(
        (p) =>
          p.type === "Identifier" && p.typeAnnotation !== null && p.typeAnnotation !== undefined,
      ),
      name,
    ).toBe(true);
  }
  const body = declaration(source, "award").body;
  const inferred = nodes(body, "VariableDeclaration")
    .filter((d) => d.kind === "const")
    .flatMap((d) => nodes(d.declarations, "VariableDeclarator"))
    .filter((v) => nodes(v.id, "TSTypeAnnotation").length === 0);
  expect(
    inferred.some((v) =>
      nodes(v.init, "CallExpression").some((c) =>
        nodes(c.callee, "Identifier").some((id) => id.name === "round"),
      ),
    ),
  ).toBe(true);
  expect(
    nodes(body, "CallExpression").some((c) =>
      nodes(c.callee, "Identifier").some((id) => id.name === "medal"),
    ),
  ).toBe(true);
});
