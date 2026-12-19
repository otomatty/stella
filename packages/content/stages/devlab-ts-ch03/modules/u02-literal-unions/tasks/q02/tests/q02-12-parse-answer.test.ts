// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { parseAnswer, type Answer, responseCounts } from "../src/q02-12-parse-answer";
test("問12 parseAnswer", () => {
  expectTypeOf<Answer>().toEqualTypeOf<"yes" | "no" | "maybe">();
  expect(parseAnswer("YES")).toBe("yes");
  expect(parseAnswer("maybe")).toBe("maybe");
  expect(parseAnswer("ok")).toBeUndefined();
  expectTypeOf(parseAnswer).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(parseAnswer).returns.toEqualTypeOf<Answer | undefined>();
});

test("responseCounts の確認", () => {
  expect(responseCounts([" Yes ", "NO", "maybe", "?", ""])).toStrictEqual({ yes: 1, invalid: 2 });
  expect(responseCounts([])).toStrictEqual({ yes: 0, invalid: 0 });
  expectTypeOf(responseCounts).toEqualTypeOf<
    (texts: readonly string[]) => { yes: number; invalid: number }
  >();
});
