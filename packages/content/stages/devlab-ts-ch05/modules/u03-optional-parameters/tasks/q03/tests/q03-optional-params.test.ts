import source from "../src/q03-optional-params.ts?raw";
import { declaration, nodes } from "./syntax";
import { describe, expect, expectTypeOf, test } from "vitest";
import { createTag, formatName, greet, visitorLine } from "../src/q03-optional-params";

describe("greet", () => {
  test("title の有無で呼び方を変える", () => {
    expect(greet("山田", "部長")).toBe("山田部長、こんにちは");
    expect(greet("山田")).toBe("山田さん、こんにちは");
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(greet).parameters.toEqualTypeOf<[string, string?]>();
    expectTypeOf(greet).returns.toEqualTypeOf<string>();
  });
});

describe("formatName", () => {
  test("渡された部分だけをつなぐ", () => {
    expect(formatName("Kennedy", "John", "F")).toBe("Kennedy F John");
    expect(formatName("山田", "太郎")).toBe("山田 太郎");
    expect(formatName("山田")).toBe("山田");
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(formatName).parameters.toEqualTypeOf<[string, string?, string?]>();
    expectTypeOf(formatName).returns.toEqualTypeOf<string>();
  });
});

describe("createTag", () => {
  test("color がなければ gray", () => {
    expect(createTag("重要", "red")).toEqual({ name: "重要", color: "red" });
    expect(createTag("メモ")).toEqual({ name: "メモ", color: "gray" });
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(createTag).parameters.toEqualTypeOf<[string, string?]>();
    expectTypeOf(createTag).returns.toEqualTypeOf<{ name: string; color: string }>();
  });
});

test("visitorLine の確認", () => {
  expect(visitorLine("山田")).toBe("山田さん、こんにちは [gray]");
  expect(visitorLine("合田", "空", undefined, "様", "blue")).toBe("合田 空様、こんにちは [blue]");
  expect(visitorLine("A", undefined, "B", "", "")).toBe("A B、こんにちは []");
  expectTypeOf(visitorLine).toEqualTypeOf<
    (last: string, first?: string, middle?: string, title?: string, color?: string) => string
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "greet").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
  expect(
    declaration(source, "formatName").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(2);
  expect(
    declaration(source, "createTag").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(1);
});
