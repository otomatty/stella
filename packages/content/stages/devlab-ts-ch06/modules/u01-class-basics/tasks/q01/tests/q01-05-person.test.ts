// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { Person } from "../src/q01-05-person";

test("問5 Person", () => {
  expect(new Person("山田", 30).greet()).toBe("こんにちは、山田です（30歳）");
  expectTypeOf(Person).constructorParameters.toEqualTypeOf<[name: string, age: number]>();
  expectTypeOf<Person["greet"]>().toEqualTypeOf<() => string>();
});

test("境界と組み合わせ", () => {
  expect(new Person("七海", 0).greet()).toBe("こんにちは、七海です（0歳）");
});
