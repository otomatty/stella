// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { ageOn, ageGroups } from "../src/q03-15-age-on";
test("問15 ageOn", () => {
  const birthday = new Date(2000, 3, 2);
  expect(ageOn(birthday, new Date(2026, 3, 1))).toBe(25);
  expect(ageOn(birthday, new Date(2026, 3, 2))).toBe(26);
  expect(ageOn(birthday, new Date(2026, 11, 31))).toBe(26);
  expectTypeOf(ageOn).parameters.toEqualTypeOf<[Date, Date]>();
  expectTypeOf(ageOn).returns.toEqualTypeOf<number>();
});

test("ageGroups の確認", () => {
  expectTypeOf(ageGroups).toEqualTypeOf<
    (people: readonly { id: number; birthday: Date }[], today: Date) => Map<number, number>
  >();
  const leap = new Date(2020, 1, 29);
  expect(ageOn(leap, new Date(2025, 1, 28))).toBe(4);
  expect(ageOn(leap, new Date(2025, 2, 1))).toBe(5);
  expect([
    ...ageGroups(
      [
        { id: 1, birthday: leap },
        { id: 2, birthday: new Date(2021, 2, 1) },
        { id: 1, birthday: new Date(2019, 1, 1) },
        { id: 3, birthday: leap },
      ],
      new Date(2025, 2, 1),
    ),
  ]).toStrictEqual([
    [5, 2],
    [4, 1],
  ]);
  expect(ageGroups([], leap).size).toBe(0);
});
