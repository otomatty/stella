// このファイルは書き換えないでください
import source from "../src/q08-06-mean-pair.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { meanPair, passPair } from "../src/q08-06-mean-pair";
test("問6 meanPair", () => {
  expect(meanPair(4, 7)).toBe(5.5);
  expect(meanPair(-1, 1)).toBe(0);
  expect(meanPair(0, 2)).toBe(1);
  expectTypeOf(meanPair).toEqualTypeOf<(a: number, b: number) => number>();
});

test("passPair の確認", () => {
  expect(passPair(59, 61)).toBe(true);
  expect(passPair(59, 60)).toBe(false);
  expect(passPair(80, 80)).toBe(true);
  expectTypeOf(passPair).toEqualTypeOf<(a: number, b: number) => boolean>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["meanPair", "passPair"]) {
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
  expect(nodes(declaration(source, "meanPair").body, "TSAnyKeyword")).toHaveLength(0);
});
