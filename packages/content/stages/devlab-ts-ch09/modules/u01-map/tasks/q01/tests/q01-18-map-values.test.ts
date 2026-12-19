// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { mapValues, adjust } from "../src/q01-18-map-values";
test("問18 mapValues", () => {
  const scores = new Map([
    ["a", 1],
    ["b", 2],
  ]);
  expect([...mapValues(scores, (n) => n * 10).entries()]).toEqual([
    ["a", 10],
    ["b", 20],
  ]);
  expectTypeOf(mapValues).parameters.toEqualTypeOf<[Map<string, number>, (n: number) => number]>();
  expectTypeOf(mapValues).returns.toEqualTypeOf<Map<string, number>>();
});

test("adjust の確認", () => {
  expectTypeOf(adjust).toEqualTypeOf<
    (
      scores: Map<string, number>,
      transform: (n: number) => number,
      min: number,
    ) => Map<string, number>
  >();
  const m = new Map<string, number>([
    ["b", 0],
    ["a", 2],
    ["c", 2],
  ]);
  const log: number[] = [];
  expect([
    ...adjust(
      m,
      (n) => {
        log.push(n);
        return 3 - n;
      },
      1,
    ),
  ]).toStrictEqual([
    ["b", 3],
    ["a", 1],
    ["c", 1],
  ]);
  expect(log).toStrictEqual([0, 2, 2]);
  expect([...adjust(m, (n) => n * n, 2)]).toStrictEqual([
    ["a", 4],
    ["c", 4],
  ]);
  expect(m.get("b")).toBe(0);
  expect(mapValues(m, (n) => n + 1).get("b")).toBe(1);
});
