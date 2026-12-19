// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { lastSeen, activity } from "../src/q01-20-last-seen";
test("問20 lastSeen", () => {
  const events = [
    { user: "a", time: 5 },
    { user: "b", time: 1 },
    { user: "a", time: 3 },
    { user: "b", time: 9 },
  ];
  expect([...lastSeen(events).entries()]).toEqual([
    ["a", 5],
    ["b", 9],
  ]);
  expectTypeOf(lastSeen).returns.toEqualTypeOf<Map<string, number>>();
});

test("activity の確認", () => {
  expect(
    activity(
      [
        { user: "b", time: 0 },
        { user: "a", time: 5 },
        { user: "b", time: 5 },
        { user: "a", time: 3 },
        { user: "c", time: 2 },
      ],
      3,
      2,
    ),
  ).toStrictEqual([
    { user: "b", last: 5, visits: 1 },
    { user: "a", last: 5, visits: 2 },
  ]);
  expect(
    activity(
      [
        { user: "a", time: -3 },
        { user: "b", time: -1 },
      ],
      -3,
      1,
    ),
  ).toStrictEqual([{ user: "b", last: -1, visits: 1 }]);
  expect(activity([{ user: "a", time: 2 }], 0, 0)).toStrictEqual([]);
  expect(activity([], 0, 5)).toStrictEqual([]);
  expectTypeOf(activity).toEqualTypeOf<
    (
      events: readonly { user: string; time: number }[],
      since: number,
      limit: number,
    ) => { user: string; last: number; visits: number }[]
  >();
});
