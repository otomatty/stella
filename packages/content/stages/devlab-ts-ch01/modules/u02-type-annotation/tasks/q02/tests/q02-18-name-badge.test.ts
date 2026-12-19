// このファイルは書き換えないでください
import source from "../src/q02-18-name-badge.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { nameBadge } from "../src/q02-18-name-badge";
test("問18 nameBadge", () => {
  expect(nameBadge("sora", 3, true)).toBe("客S--");
  expect(nameBadge("Ann", 1, false)).toBe("A");
  expect(nameBadge("k", 2, false)).toBe("K-");
  expect(nameBadge("a", 1, true)).toBe("客A");
  expectTypeOf(nameBadge).toEqualTypeOf<(name: string, width: number, guest: boolean) => string>();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["nameBadge"]) {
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
