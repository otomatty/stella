// このファイルは書き換えないでください
import source from "../src/q02-13-session.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { Session } from "../src/q02-13-session";

test("問13 Session", () => {
  const s = new Session();
  expect(s.isLoggedIn()).toBe(false);
  s.login("t");
  expect(s.isLoggedIn()).toBe(true);
  s.logout();
  expect(s.isLoggedIn()).toBe(false);
  // @ts-expect-error トークンは private
  expectTypeOf<Session>().toHaveProperty("token");
});

test("状態の変化と境界", () => {
  const session = new Session();
  let called = 0;
  const f = (): string => String(++called);
  expect(session.run(f)).toBeUndefined();
  session.login("");
  expect(session.run(f)).toBe("1");
  session.logout();
  expect(session.run(f)).toBeUndefined();
  expect(called).toBe(1);
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "Session").privateFields).toBeGreaterThanOrEqual(1);
});
