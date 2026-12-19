// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { incrementAll } from "../src/q02-05-increment-all";
test("問5 incrementAll", () => {
  const counts = [1, 2];
  incrementAll(counts);
  expect(counts).toEqual([2, 3]);
  expectTypeOf(incrementAll).parameters.toEqualTypeOf<[number[]]>();
  expectTypeOf(incrementAll).returns.toBeVoid();
});

test("負の数を含む配列の連続更新と空配列", () => {
  const values = [-1, 0, 3];
  incrementAll(values);
  incrementAll(values);
  expect(values).toStrictEqual([1, 2, 5]);
  const empty: number[] = [];
  incrementAll(empty);
  expect(empty).toHaveLength(0);
});
