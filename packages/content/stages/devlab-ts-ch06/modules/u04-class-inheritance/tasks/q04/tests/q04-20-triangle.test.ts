// このファイルは書き換えないでください
import source from "../src/q04-20-triangle.ts?raw";
import { contract, concrete, usesSuper } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { Polygon, Triangle, NamedPolygon, polygonReport } from "../src/q04-20-triangle";

test("問20 Triangle", () => {
  expect(new Polygon(5).describe()).toBe("5角形");
  expect(new Triangle().describe()).toBe("3角形");
  expectTypeOf(Triangle).constructorParameters.toEqualTypeOf<[]>();
});

test("polygonReport の確認", () => {
  expectTypeOf(polygonReport).toEqualTypeOf<
    (
      shapes: readonly Polygon[],
      accept: (sides: number) => boolean,
    ) => { triangles: number; names: string[]; sides: number }
  >();
  const shapes = Object.freeze([
    new NamedPolygon(5, "家"),
    new Polygon(6),
    new Triangle(),
    new NamedPolygon(3, "山"),
    new Polygon(3),
  ]);
  expect(polygonReport(shapes, (s) => s <= 5)).toStrictEqual({
    triangles: 1,
    names: ["3角形", "山（3角形）", "3角形", "家（5角形）"],
    sides: 14,
  });
  expect(polygonReport(shapes, (s) => s > 5)).toStrictEqual({
    triangles: 0,
    names: ["6角形"],
    sides: 6,
  });
  expect(polygonReport([], () => true)).toStrictEqual({ triangles: 0, names: [], sides: 0 });
  expect(new NamedPolygon(3, "波").describe()).toBe("波（3角形）");
});

test("親クラスを継承する宣言", () => {
  expect(contract(source, "Described")).toBe(true);
  expect(concrete(source, "Polygon").interfaces).toContain("Described");
  expect(concrete(source, "Triangle").parent).toBe("Polygon");
  expect(concrete(source, "NamedPolygon").parent).toBe("Polygon");
});

test("親のメソッドを利用する", () => {
  expect(usesSuper(source, "NamedPolygon", "describe")).toBe(true);
});
