// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { composeTwo, transformBatches } from "../src/q07-20-compose-two";
test("問20 composeTwo", () => {
  expect(
    composeTwo(
      (n) => n + 1,
      (n) => n * 10,
      2,
    ),
  ).toBe(30);
  expectTypeOf(composeTwo).parameters.toEqualTypeOf<
    [(n: number) => number, (n: number) => number, number]
  >();
  expectTypeOf(composeTwo).returns.toEqualTypeOf<number>();
});

test("順番によって結果が変わる関数", () => {
  const trace: string[] = [];
  expect(
    composeTwo(
      (n) => {
        trace.push(`f${n}`);
        return n - 3;
      },
      (n) => {
        trace.push(`g${n}`);
        return n * n;
      },
      8,
    ),
  ).toBe(25);
  expect(trace).toStrictEqual(["f8", "g5"]);
});

test("transformBatches の確認", () => {
  expect(
    transformBatches({ first: (n) => n + 1, second: (n) => n * 2 }, [-2, -1], [2]),
  ).toStrictEqual([0, 6]);
  expect(
    transformBatches({ first: (n) => -n, second: (n) => n - 2, min: -4 }, [1, 2, 3]),
  ).toStrictEqual([-3, -4]);
  expect(transformBatches({ first: (n) => n, second: (n) => n })).toStrictEqual([]);

  expectTypeOf(transformBatches).toEqualTypeOf<
    (
      options: { first: (n: number) => number; second: (n: number) => number; min?: number },
      ...batches: (readonly number[])[]
    ) => number[]
  >();
  const steps: string[] = [];
  expect(
    transformBatches(
      {
        first: (n) => {
          steps.push(`a${n}`);
          return n + 1;
        },
        second: (n) => {
          steps.push(`b${n}`);
          return n * 2;
        },
        min: 5,
      },
      Object.freeze([1]),
      [3],
    ),
  ).toStrictEqual([8]);
  expect(steps).toStrictEqual(["a1", "b2", "a3", "b4"]);
});
