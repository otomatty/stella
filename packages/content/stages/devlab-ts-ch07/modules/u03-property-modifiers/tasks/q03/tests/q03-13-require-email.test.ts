// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { requireEmail, type Profile, emailReport } from "../src/q03-13-require-email";
test("問13 requireEmail", () => {
  expect(requireEmail({ name: "山田", email: "y@example.com" })).toBe("y@example.com");
  expect(() => requireEmail({ name: "山田" })).toThrow("email がありません");
  expectTypeOf(requireEmail).parameters.toEqualTypeOf<[Profile]>();
  expectTypeOf(requireEmail).returns.toEqualTypeOf<string>();
});

test("emailReport の確認", () => {
  expectTypeOf(emailReport).toEqualTypeOf<
    (people: readonly Profile[], missing: (name: string) => void) => string[]
  >();
  const names: string[] = [];
  expect(
    emailReport(
      [{ name: "山" }, { name: "空", email: "", age: 0 }, { name: "山", email: "x" }],
      (s) => {
        names.push(s);
      },
    ),
  ).toStrictEqual(["", "x"]);
  expect(names).toStrictEqual(["山"]);
  expect(
    emailReport([], (s) => {
      names.push(s);
    }),
  ).toStrictEqual([]);
});
