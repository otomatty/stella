// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { latest, lastVisit } from "../src/q03-19-latest";
test("問19 latest", () => {
  const dates = [new Date(2026, 3, 1), new Date(2026, 3, 3), new Date(2026, 3, 2)];
  expect(latest(dates)).toBe(dates[1]);

  expectTypeOf(latest).parameters.toEqualTypeOf<[Date[]]>();
  expectTypeOf(latest).returns.toEqualTypeOf<Date | undefined>();
});

test("lastVisit の確認", () => {
  expectTypeOf(lastVisit).toEqualTypeOf<
    (
      events: readonly { user: string; at: Date }[],
      blocked: ReadonlySet<string>,
    ) => Map<string, Date>
  >();
  const d = new Date(4);
  const out = lastVisit(
    [
      { user: "b", at: d },
      { user: "a", at: new Date(0) },
      { user: "b", at: new Date(1) },
      { user: "x", at: new Date(7) },
      { user: "n", at: new Date(NaN) },
    ],
    new Set(["x"]),
  );
  expect([...out.keys()]).toStrictEqual(["b", "a"]);
  expect(out.get("b")).toEqual(d);
  expect(out.get("b")).not.toBe(d);
  expect(lastVisit([], new Set()).size).toBe(0);
  expect(latest([])).toBeUndefined();
});
