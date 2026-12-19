// このファイルは書き換えないでください
import source from "../src/q04-07-polite-greeter.ts?raw";
import { concrete, usesSuper } from "./syntax";
import { expect, test } from "vitest";
import { Greeter, PoliteGreeter } from "../src/q04-07-polite-greeter";

test("問7 PoliteGreeter", () => {
  expect(new Greeter().greet("山田")).toBe("こんにちは、山田さん");
  expect(new PoliteGreeter().greet("山田")).toBe("こんにちは、山田さん。よろしくお願いします");
});

test("境界と組み合わせ", () => {
  expect(new PoliteGreeter().greet("葵")).toBe("こんにちは、葵さん。よろしくお願いします");
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "PoliteGreeter").parent).toBe("Greeter");
});

test("親のメソッドを利用する", () => {
  expect(usesSuper(source, "PoliteGreeter", "greet")).toBe(true);
});
