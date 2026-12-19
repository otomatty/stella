// このファイルは書き換えないでください
import source from "../src/q02-20-reception.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { reception } from "../src/q02-20-reception";
test("問20 reception", () => {
  expect(reception("山田", 18, true, true)).toBe("山田さん（1,250円）");
  expect(reception("A", 70, true, false)).toBe("Aさん（2,500円）");
  expect(reception("B", 17, true, false)).toBe("Bさん（対象外）");
  expect(reception("C", 71, true, true)).toBe("Cさん（対象外）");
  expect(reception("D", 25, false, true)).toBe("Dさん（対象外）");
  expectTypeOf(reception).toEqualTypeOf<
    (name: string, age: number, licensed: boolean, member: boolean) => string
  >();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["reception"]) {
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
