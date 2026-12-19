// このファイルは書き換えないでください
import source from "../src/q02-19-can-drive.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { canDrive, canRent } from "../src/q02-19-can-drive";
test("問19 canDrive", () => {
  expect(canDrive(20, true)).toBe(true);
  expect(canDrive(20, false)).toBe(false);
  expect(canDrive(17, true)).toBe(false);
  expectTypeOf(canDrive).parameters.toEqualTypeOf<[number, boolean]>();
  expectTypeOf(canDrive).returns.toEqualTypeOf<boolean>();
});

test("18歳の境界と免許の有無", () => {
  expect(canDrive(18, true)).toBe(true);
  expect(canDrive(18, false)).toBe(false);
});

test("canRent の確認", () => {
  expect(canRent(18, true, 0, true)).toBe(true);
  expect(canRent(20, true, 2, false)).toBe(true);
  expect(canRent(18, true, 1, false)).toBe(false);
  expect(canRent(20, false, 2, true)).toBe(false);
  expect(canRent(17, true, 2, true)).toBe(false);
  expectTypeOf(canRent).toEqualTypeOf<
    (age: number, hasLicense: boolean, years: number, accompanied: boolean) => boolean
  >();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["canDrive", "canRent"]) {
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
});
