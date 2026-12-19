// このファイルは書き換えないでください
import source from "../src/q01-08-endpoint.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Endpoint, type EndpointName } from "../src/q01-08-endpoint";
test("問8 Endpoint", () => {
  expectTypeOf<Endpoint>().toEqualTypeOf<"/api/users" | "/api/rooms">();
});

test("EndpointName の型", () => {
  expectTypeOf<EndpointName>().toEqualTypeOf<"users" | "rooms">();
});

test("指定された型の作り方を確認する", () => {
  const tagsEndpoint = typeOperators(source, "Endpoint");
  expect(tagsEndpoint, "Endpoint").toContain("typeof ENDPOINTS");
  expect(tagsEndpoint, "Endpoint").toContain("typeof ENDPOINTS");
  expect(tagsEndpoint, "Endpoint").toContain("keyof");
  expect(tagsEndpoint, "Endpoint").toContain("[]");
});
