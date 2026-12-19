// このファイルは書き換えないでください
import source from "../src/q04-01-greet-guest.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { greetGuest } from "../src/q04-01-greet-guest";
test("問1 greetGuest", () => {
  expect(greetGuest()).toBe("こんにちは、ゲストさん");
  expect(greetGuest("山田")).toBe("こんにちは、山田さん");
  expectTypeOf(greetGuest).parameters.toEqualTypeOf<[string?]>();
  expectTypeOf(greetGuest).returns.toEqualTypeOf<string>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "greetGuest").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(1);
});
