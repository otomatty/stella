// このファイルは書き換えないでください
import source from "../src/q02-06-serial-number.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { SerialNumber } from "../src/q02-06-serial-number";

test("問6 SerialNumber", () => {
  const s = new SerialNumber("A");
  expect(s.next()).toBe("A-1");
  expect(s.next()).toBe("A-2");
  expectTypeOf(SerialNumber).constructorParameters.toEqualTypeOf<[prefix: string]>();
  expectTypeOf<SerialNumber["next"]>().toEqualTypeOf<() => string>();
});

test("境界と組み合わせ", () => {
  const s = new SerialNumber("x");
  s.next();
  expect(new SerialNumber("x").next()).toBe("x-1");
  expect(s.next()).toBe("x-2");
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "SerialNumber").privateFields).toBeGreaterThanOrEqual(1);
});
