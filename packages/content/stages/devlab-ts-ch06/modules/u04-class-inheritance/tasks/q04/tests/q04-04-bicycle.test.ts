// このファイルは書き換えないでください
import source from "../src/q04-04-bicycle.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { Vehicle, Bicycle } from "../src/q04-04-bicycle";

test("問4 Bicycle", () => {
  expect(new Vehicle(4).describe()).toBe("車輪 4つ");
  expect(new Bicycle().describe()).toBe("車輪 2つ");
  expectTypeOf(Bicycle).constructorParameters.toEqualTypeOf<[]>();
});

test("境界と組み合わせ", () => {
  expect(new Vehicle(0).describe()).toBe("車輪 0つ");
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "Bicycle").parent).toBe("Vehicle");
});
