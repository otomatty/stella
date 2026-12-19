// このファイルは書き換えないでください
import source from "../src/q03-03-japanese-greeting.ts?raw";
import { contract, concrete } from "./syntax";
import { expect, test } from "vitest";
import { type Greeting, JapaneseGreeting } from "../src/q03-03-japanese-greeting";

test("問3 Greeting", () => {
  const g: Greeting = new JapaneseGreeting();
  expect(g.greet("山田")).toBe("こんにちは、山田さん");
});

test("境界と組み合わせ", () => {
  expect(new JapaneseGreeting().greet("ミナ")).toBe("こんにちは、ミナさん");
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "Greeting")).toBe(true);
  expect(concrete(source, "JapaneseGreeting").interfaces).toContain("Greeting");
});
