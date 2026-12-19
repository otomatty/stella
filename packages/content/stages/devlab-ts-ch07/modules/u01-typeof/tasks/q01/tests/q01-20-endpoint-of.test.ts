// このファイルは書き換えないでください
import source from "../src/q01-20-endpoint-of.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { endpointOf, planRequests } from "../src/q01-20-endpoint-of";
test("問20 endpointOf", () => {
  expect(endpointOf("rooms")).toBe("/api/rooms");
  expectTypeOf(endpointOf).parameters.toEqualTypeOf<["users" | "rooms"]>();
  expectTypeOf(endpointOf).returns.toEqualTypeOf<string>();
});

test("planRequests の確認", () => {
  expectTypeOf(planRequests).toEqualTypeOf<
    (
      names: readonly string[],
      send: (url: ReturnType<typeof endpointOf>) => boolean,
    ) => { sent: string[]; failed: string[]; invalid: string[] }
  >();
  const urls: string[] = [];
  expect(
    planRequests([" rooms ", "users", "rooms", "bad ", "users", "", "toString"], (url) => {
      urls.push(url);
      return url.endsWith("users");
    }),
  ).toStrictEqual({
    sent: ["/api/users"],
    failed: ["/api/rooms"],
    invalid: ["bad ", "", "toString"],
  });
  expect(urls).toStrictEqual(["/api/rooms", "/api/users"]);
  expect(planRequests(["users"], () => false)).toStrictEqual({
    sent: [],
    failed: ["/api/users"],
    invalid: [],
  });
  expect(planRequests([], () => true)).toStrictEqual({ sent: [], failed: [], invalid: [] });
  expect(endpointOf("users")).toBe("/api/users");
});

test("指定された型の作り方を確認する", () => {
  const tagsendpointOf = typeOperators(source, "endpointOf");
  expect(tagsendpointOf, "endpointOf").toContain("typeof ENDPOINTS");
  expect(tagsendpointOf, "endpointOf").toContain("keyof");
});
