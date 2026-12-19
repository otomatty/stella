// このファイルは書き換えないでください
import source from "../src/q06-20-is-open.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isOpen, canBook } from "../src/q06-20-is-open";
test("問20 isOpen", () => {
  expect(isOpen(9, false)).toBe(true);
  expect(isOpen(18, false)).toBe(false);
  expect(isOpen(9, true)).toBe(false);
  expect(isOpen(14, true)).toBe(true);
  expectTypeOf(isOpen).parameters.toEqualTypeOf<[number, boolean]>();
  expectTypeOf(isOpen).returns.toEqualTypeOf<boolean>();
});

test("境界と組み合わせ", () => {
  expect(isOpen(15, true)).toBe(false);

  expect(isOpen(10, true)).toBe(true);

  expect(isOpen(17, false)).toBe(true);
});

test("canBook の確認", () => {
  expect(canBook(" 田中 ", 6, 14, 30, 30, false)).toBe(true);
  expect(canBook("田中", 0, 14, 30, 31, false)).toBe(false);
  expect(canBook("田中", 1, 17, 59, 1, false)).toBe(true);
  expect(canBook("田中", 5, 17, 50, 11, false)).toBe(false);
  expect(canBook(" ", 1, 9, 0, 30, false)).toBe(false);
  expect(canBook("A", 1, 9, 0, 30, true)).toBe(false);
  expect(canBook("A", 6, 9, 30, 30, false)).toBe(false);
  expect(canBook("A", 7, 10, 0, 20, false)).toBe(false);
  expect(canBook("A", 3, 10, 60, 20, false)).toBe(false);
  expect(canBook("A", 1, 10, 0, 0, false)).toBe(false);
  expectTypeOf(canBook).toEqualTypeOf<
    (
      name: string,
      day: number,
      hour: number,
      minute: number,
      duration: number,
      closed: boolean,
    ) => boolean
  >();
});

test("休日と終了時刻を型推論で受け取る", () => {
  const body = declaration(source, "canBook").body;
  const vars = nodes(body, "VariableDeclaration")
    .filter((node) => node.kind === "const")
    .flatMap((node) => nodes(node.declarations, "VariableDeclarator"));
  const ids = nodes(body, "Identifier");
  const inferred = vars
    .flatMap((v) => nodes(v.id, "Identifier"))
    .filter((id) => id.typeAnnotation === undefined || id.typeAnnotation === null);
  expect(
    inferred.filter((v) => ids.some((id) => id !== v && id.name === v.name)).length,
  ).toBeGreaterThanOrEqual(2);
});
