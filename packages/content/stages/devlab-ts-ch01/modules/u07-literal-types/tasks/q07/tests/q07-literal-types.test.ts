import source from "../src/q07-literal-types.ts?raw";
import { declaration, inferredConstant } from "./syntax";
import { describe, expect, expectTypeOf, test } from "vitest";
import { START_POSITION, move, elevator } from "../src/q07-literal-types";

describe("move", () => {
  test('"up" なら1増やし、"down" なら1減らす', () => {
    expect(move(5, "up")).toBe(6);
    expect(move(5, "down")).toBe(4);
  });

  test('direction は "up" と "down" だけを受け付ける', () => {
    expectTypeOf(move).parameters.toEqualTypeOf<[number, "up" | "down"]>();
    expectTypeOf(move).returns.toEqualTypeOf<number>();
    // @ts-expect-error "left" は渡せない
    expectTypeOf(move).toBeCallableWith(5, "left");
  });
});

describe("START_POSITION", () => {
  test("値が 0", () => {
    expect(START_POSITION).toBe(0);
    expect(move(START_POSITION, "up")).toBe(1);
  });

  test("型が 0", () => {
    expectTypeOf<typeof START_POSITION>().toEqualTypeOf<0>();
  });
});

test("elevator の確認", () => {
  expect(elevator(0, " UP ", false)).toBe("上昇");
  expect(elevator(2, "down", false)).toBe("下降");
  expect(elevator(0, "down", false)).toBe("停止");
  expect(elevator(5, "up", false)).toBe("停止");
  expect(elevator(2, "up", true)).toBe("停止");
  expect(elevator(2, "side", true)).toBe("入力エラー");
  expect(elevator(6, "down", false)).toBe("入力エラー");
  expectTypeOf(elevator).toEqualTypeOf<
    (floor: number, input: string, locked: boolean) => "上昇" | "下降" | "停止" | "入力エラー"
  >();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["move", "elevator"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeTruthy();
    expect(
      fn.params.every(
        (p) =>
          p.type === "Identifier" && p.typeAnnotation !== null && p.typeAnnotation !== undefined,
      ),
      name,
    ).toBe(true);
  }
});

test("型注釈なしの const から型を推論する", () => {
  expect(inferredConstant(source, "START_POSITION")).toBe(true);
});
