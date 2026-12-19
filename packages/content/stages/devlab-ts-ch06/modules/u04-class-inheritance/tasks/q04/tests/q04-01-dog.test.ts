// このファイルは書き換えないでください
import source from "../src/q04-01-dog.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { Animal, Dog } from "../src/q04-01-dog";

test("問1 Dog", () => {
  expect(new Animal("なにか").speak()).toBe("…");
  expect(new Dog("ポチ").speak()).toBe("ポチ: ワン");
  expect(new Dog("ポチ")).toBeInstanceOf(Animal);
});

test("境界と組み合わせ", () => {
  const x: Animal = new Dog("ジロ");
  expect(x.speak()).toBe("ジロ: ワン");
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "Dog").parent).toBe("Animal");
});
