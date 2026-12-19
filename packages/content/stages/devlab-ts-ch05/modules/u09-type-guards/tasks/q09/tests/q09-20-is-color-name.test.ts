// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isColorName, colorHistory } from "../src/q09-20-is-color-name";
test("問20 isColorName", () => {
  expect(isColorName("red")).toBe(true);
  expect(isColorName("pink")).toBe(false);
  expectTypeOf(isColorName).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(isColorName).guards.toEqualTypeOf<"red" | "green" | "blue">();
});

test("colorHistory の確認", () => {
  expectTypeOf(colorHistory).toEqualTypeOf<
    (
      options: { limit?: number },
      onReject: (x: unknown) => void,
    ) => (...values: unknown[]) => ("red" | "green" | "blue")[]
  >();
  const rejected: unknown[] = [];
  const read = colorHistory({ limit: 2 }, (x) => {
    rejected.push(x);
  });
  const other = colorHistory({}, (x) => {
    rejected.push(x);
  });
  const snapshot = read(" Red ", null, "blue");
  expect(snapshot).toStrictEqual(["red", "blue"]);
  snapshot.pop();
  expect(read(1, "green", " Pink ")).toStrictEqual(["blue", "green"]);
  expect(read()).toStrictEqual(["blue", "green"]);
  expect(other("blue", "red", "red", "green")).toStrictEqual(["red", "red", "green"]);
  expect(
    colorHistory({ limit: 0 }, (x) => {
      rejected.push(x);
    })("red"),
  ).toStrictEqual([]);
  expect(rejected).toStrictEqual([null, 1, " Pink "]);
});
