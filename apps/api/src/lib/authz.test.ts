import { DrizzleQueryError } from "drizzle-orm";
import { Hono } from "hono";
import { afterEach, expect, it, vi } from "vitest";
import { errorResponse } from "./authz.js";

afterEach(() => vi.restoreAllMocks());

it("logs only request metadata for a D1 bind limit error wrapped by Drizzle", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
  const error = new DrizzleQueryError(
    "select ?",
    ["private@example.test"],
    new Error("D1_ERROR: too many SQL variables"),
  );
  const app = new Hono();
  app.get("/items", (c) => errorResponse(c, error));

  const response = await app.request("/items?filter=private");

  expect(response.status).toBe(500);
  await expect(response.json()).resolves.toEqual({ error: "内部エラーが発生しました" });
  expect(log.mock.calls).toEqual([
    ["[d1-binds] too many SQL variables", { path: "/items", method: "GET" }],
  ]);
});
