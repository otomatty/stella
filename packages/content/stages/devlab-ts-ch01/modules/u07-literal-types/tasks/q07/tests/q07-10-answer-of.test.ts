// このファイルは書き換えないでください
import source from "../src/q07-10-answer-of.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { answerOf, approve } from "../src/q07-10-answer-of";
test("問10 answerOf", () => {
  expect(answerOf(true)).toBe("yes");
  expect(answerOf(false)).toBe("no");
  expectTypeOf(answerOf).parameters.toEqualTypeOf<[boolean]>();
  expectTypeOf(answerOf).returns.toEqualTypeOf<"yes" | "no">();
});

test("approve の確認", () => {
  expect(approve(true, false)).toBe("yes");
  expect(approve(false, true)).toBe("no");
  expect(approve(true, true)).toBe("invalid");
  expect(approve(false, false)).toBe("invalid");
  expectTypeOf(approve).toEqualTypeOf<(yes: boolean, no: boolean) => "yes" | "no" | "invalid">();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["answerOf", "approve"]) {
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
