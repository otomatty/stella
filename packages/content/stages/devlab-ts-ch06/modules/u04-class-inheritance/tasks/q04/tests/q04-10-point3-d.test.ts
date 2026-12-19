// このファイルは書き換えないでください
import source from "../src/q04-10-point3-d.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { Point2D, Point3D } from "../src/q04-10-point3-d";

test("問10 Point3D", () => {
  expect(new Point2D(1, 2).label()).toBe("(1, 2)");
  expect(new Point3D(1, 2, 3).label()).toBe("(1, 2, 3)");
});

test("境界と組み合わせ", () => {
  const x: Point2D = new Point3D(-1, 0, 5);
  expect(x.label()).toBe("(-1, 0, 5)");
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "Point3D").parent).toBe("Point2D");
});
