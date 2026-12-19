// このファイルは書き換えないでください
import source from "../src/q04-11-kind-of.ts?raw";
import { concrete, declaration, nodes } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { Creature, Fish, Bird, kindOf, animalName } from "../src/q04-11-kind-of";

test("問11 kindOf", () => {
  expect(kindOf(new Fish("金魚"))).toBe("魚");
  expect(kindOf(new Bird("ピーちゃん"))).toBe("鳥");
  expect(kindOf(new Creature("なにか"))).toBe("その他");
});

test("animalName の確認", () => {
  expect(animalName(new Fish("鳥"))).toBe("魚: 鳥");
  expect(animalName(new Bird("魚"))).toBe("鳥: 魚");
  expect(animalName(new Creature("猫"))).toBe("その他: 猫");
  expectTypeOf(animalName).toEqualTypeOf<(c: Creature) => string>();
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "Fish").parent).toBe("Creature");
  expect(concrete(source, "Bird").parent).toBe("Creature");
});

test("instanceof で子クラスを見分ける", () => {
  const body = declaration(source, "kindOf").body;
  const blocks = [
    body,
    ...nodes(body, "ArrowFunctionExpression").map((fn) => fn.body),
    ...nodes(body, "FunctionExpression").map((fn) => fn.body),
  ];
  expect(
    blocks.some((b) => nodes(b, "BinaryExpression").some((x) => x.operator === "instanceof")),
  ).toBe(true);
});
