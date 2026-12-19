// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { Greeter } from "../src/q01-20-greeter";

test("問20 Greeter", () => {
  expect(new Greeter("おはよう").greet("山田")).toBe("おはよう、山田さん");
  expectTypeOf(Greeter).constructorParameters.toEqualTypeOf<[greeting: string]>();
  expectTypeOf<Greeter["greet"]>().toEqualTypeOf<(name: string) => string>();
});

test("状態の変化と境界", () => {
  const a = new Greeter("朝");
  const b = new Greeter("昼");
  const log: string[] = [];
  a.greet("空");
  expect(
    a.send(
      (n) => {
        log.push(n);
        return n !== "山";
      },
      " 空 ",
      "",
      "山",
      "空",
      "海",
    ),
  ).toStrictEqual(["朝、空さん", "朝、海さん"]);
  expect(log).toStrictEqual(["空", "山", "海"]);
  a.recipients().pop();
  expect(a.send(() => true, "山", "海")).toStrictEqual(["朝、山さん"]);
  expect(a.recipients()).toStrictEqual(["空", "海", "山"]);
  expect(b.send(() => true, "空")).toStrictEqual(["昼、空さん"]);
  a.greeting = "夜";
  a.reset();
  expect(a.recipients()).toStrictEqual([]);
  expect(a.send(() => true, "空")).toStrictEqual(["朝、空さん"]);
});
