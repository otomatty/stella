// このファイルは書き換えないでください
import source from "../src/q02-14-mood-emoji.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { moodEmoji, reaction } from "../src/q02-14-mood-emoji";
test("問14 moodEmoji", () => {
  expect(moodEmoji("happy")).toBe("😊");
  expect(moodEmoji("sad")).toBe("😢");
  expect(moodEmoji("angry")).toBe("😠");
  expectTypeOf(moodEmoji).parameters.toEqualTypeOf<["happy" | "sad" | "angry"]>();
  expectTypeOf(moodEmoji).returns.toEqualTypeOf<"😊" | "😢" | "😠">();
});

test("reaction の確認", () => {
  expect(reaction(" 海 ", "happy")).toBe("海 😊");
  expect(reaction(" ", "sad")).toBe("匿名 😢");
  expect(reaction(" A ", null)).toBe("A");
  expectTypeOf(reaction).toEqualTypeOf<
    (name: string, mood: "happy" | "sad" | "angry" | null) => string
  >();
});

test("引数を switch で分岐する", () => {
  for (const name of ["moodEmoji"]) {
    const fn = declaration(source, name);
    const params = nodes(fn.params, "Identifier").map((id) => id.name);
    const switches = nodes(fn.body, "SwitchStatement");
    expect(
      switches.some(
        (s) =>
          nodes(s.discriminant, "Identifier").some((id) => params.includes(id.name)) &&
          nodes(s.cases, "SwitchCase").filter((c) => c.test !== null).length >= 2,
      ),
      name,
    ).toBe(true);
  }
});
