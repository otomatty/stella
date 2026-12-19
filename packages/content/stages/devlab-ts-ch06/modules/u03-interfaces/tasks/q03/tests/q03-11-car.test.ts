// このファイルは書き換えないでください
import source from "../src/q03-11-car.ts?raw";
import { contract, concrete } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { type Vehicle, Bike, Car, moves } from "../src/q03-11-car";

test("問11 Vehicle", () => {
  const vehicles: Vehicle[] = [new Bike(), new Car()];
  expect(vehicles.map((v) => v.wheels)).toEqual([2, 4]);
  expect(vehicles.map((v) => v.move())).toEqual(["スイスイ", "ブーン"]);
});

test("moves の確認", () => {
  expect(moves([new Car(), new Bike(), { wheels: 3, move: () => "三輪" }], 3)).toStrictEqual([
    "ブーン",
    "三輪",
  ]);
  expect(moves([new Bike()], 3)).toStrictEqual([]);
  expectTypeOf(moves).toEqualTypeOf<
    (vehicles: readonly Vehicle[], minWheels: number) => string[]
  >();
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "Vehicle")).toBe(true);
  expect(concrete(source, "Bike").interfaces).toContain("Vehicle");
  expect(concrete(source, "Car").interfaces).toContain("Vehicle");
});
