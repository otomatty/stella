// このファイルは書き換えないでください
import source from "../src/q02-05-settings.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { Settings } from "../src/q02-05-settings";

test("問5 Settings", () => {
  const s = new Settings({ theme: "dark" });
  expect(s.get("theme")).toBe("dark");
  expect(s.get("lang")).toBeUndefined();
  // @ts-expect-error values は private
  expectTypeOf<Settings>().toHaveProperty("values");
  expectTypeOf<Settings["get"]>().toEqualTypeOf<(key: string) => string | undefined>();
});

test("境界と組み合わせ", () => {
  const values = { font: "" };
  const settings = new Settings(values);
  values.font = "明朝";
  expect(settings.get("font")).toBe("");
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "Settings").privateFields).toBeGreaterThanOrEqual(1);
});
