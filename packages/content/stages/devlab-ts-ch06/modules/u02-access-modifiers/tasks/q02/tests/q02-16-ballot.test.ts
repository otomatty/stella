// このファイルは書き換えないでください
import source from "../src/q02-16-ballot.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { Ballot } from "../src/q02-16-ballot";

test("問16 Ballot", () => {
  const b = new Ballot();
  expect(b.result()).toBe("同数");
  b.yes();
  b.yes();
  b.no();
  expect(b.result()).toBe("賛成");
  // @ts-expect-error 票数は private
  expectTypeOf<Ballot>().toHaveProperty("yesCount");
  expectTypeOf<Ballot["result"]>().toEqualTypeOf<() => "賛成" | "反対" | "同数">();
});

test("状態の変化と境界", () => {
  const box = new Ballot();
  box.no();
  expect(box.cast("yes", null, "yes", "no")).toStrictEqual(["同数", "賛成", "同数"]);
  expect(box.cast(null)).toStrictEqual([]);
  expect(box.cast("no")).toStrictEqual(["反対"]);
  expect(new Ballot().result()).toBe("同数");
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "Ballot").privateFields).toBeGreaterThanOrEqual(2);
});
