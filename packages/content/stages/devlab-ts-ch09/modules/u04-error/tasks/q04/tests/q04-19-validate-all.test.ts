// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { validateAll, validateDays } from "../src/q04-19-validate-all";
test("問19 validateAll", () => {
  expect(() => {
    validateAll([1, 2, 0]);
  }).not.toThrow();
  let caught: unknown;
  try {
    validateAll([1, -2, 3, -4]);
  } catch (error) {
    caught = error;
  }
  expect(caught).toBeInstanceOf(AggregateError);
  if (caught instanceof AggregateError) {
    expect(caught.message).toBe("負の数があります");
    const errors: readonly unknown[] = caught.errors;
    expect(errors.map((e) => (e instanceof RangeError ? e.message : ""))).toEqual([
      "-2 は負の数です",
      "-4 は負の数です",
    ]);
  }
  expectTypeOf(validateAll).parameters.toEqualTypeOf<[number[]]>();
  expectTypeOf(validateAll).returns.toBeVoid();
});

test("validateDays の確認", () => {
  expectTypeOf(validateDays).toEqualTypeOf<
    (rows: readonly { date: Date; count: number }[]) => Map<number, number>
  >();
  const d = new Date(2024, 1, 29);
  expect([
    ...validateDays([
      { date: d, count: 2 },
      { date: new Date(2024, 1, 29, 22), count: 3 },
    ]),
  ]).toStrictEqual([[d.getTime(), 5]]);
  expect(validateDays([]).size).toBe(0);
  let caught: unknown;
  try {
    validateDays([
      { date: d, count: -1 },
      { date: d, count: 0 },
      { date: d, count: -2 },
    ]);
  } catch (error) {
    caught = error;
  }
  expect(caught).toBeInstanceOf(AggregateError);
  if (caught instanceof AggregateError) {
    const issues: unknown[] = caught.errors;
    expect(issues).toHaveLength(2);
    expect(issues.every((e) => e instanceof RangeError)).toBe(true);
    expect(issues.map((e) => (e instanceof Error ? e.message : ""))).toStrictEqual([
      "-1 は負の数です",
      "-2 は負の数です",
    ]);
  }
});
