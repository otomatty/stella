// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { errorToJson, NotFoundError, dailyErrors } from "../src/q04-20-error-to-json";
test("問20 errorToJson", () => {
  expect(errorToJson(new NotFoundError("ユーザー"))).toEqual({
    name: "NotFoundError",
    message: "ユーザー が見つかりません",
  });
  expect(errorToJson(new TypeError("型"))).toEqual({ name: "TypeError", message: "型" });
  expect(errorToJson(42)).toEqual({ name: "Unknown", message: "42" });
  expectTypeOf(errorToJson).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(errorToJson).returns.toEqualTypeOf<{ name: string; message: string }>();
});

test("dailyErrors の確認", () => {
  expectTypeOf(dailyErrors).toEqualTypeOf<
    (
      events: readonly { at: Date; error: unknown }[],
    ) => Map<string, { name: string; message: string }[]>
  >();
  const d = new Date(2024, 1, 29, 23);
  const e = new TypeError("x");
  const result = dailyErrors([
    { at: d, error: e },
    { at: d, error: new AggregateError([new Error("x"), new TypeError("x"), false]) },
    { at: new Date(2024, 2, 1), error: e },
    { at: new Date(NaN), error: "z" },
  ]);
  expect([...result]).toStrictEqual([
    [
      "2024-02-29",
      [
        { name: "TypeError", message: "x" },
        { name: "Error", message: "x" },
        { name: "Unknown", message: "false" },
      ],
    ],
    ["2024-03-01", [{ name: "TypeError", message: "x" }]],
  ]);
  expect(dailyErrors([{ at: d, error: new AggregateError([]) }]).size).toBe(0);
  expect(dailyErrors([]).size).toBe(0);
  expect(errorToJson(null)).toStrictEqual({ name: "Unknown", message: "null" });
});
