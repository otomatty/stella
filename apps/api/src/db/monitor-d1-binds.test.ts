import { sql } from "drizzle-orm";
import { integer, sqliteTable } from "drizzle-orm/sqlite-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Env } from "../env.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { getDb } from "./client.js";
import { D1_BIND_WARN_THRESHOLD, monitorD1Binds } from "./monitor-d1-binds.js";

let fixture: ReturnType<typeof sqliteD1>;

beforeEach(() => {
  fixture = sqliteD1();
});

afterEach(() => {
  fixture.sqlite.close();
  vi.restoreAllMocks();
});

describe("monitorD1Binds", () => {
  it("warns at 80 parameters and limits the SQL preview to 200 characters", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const binding = monitorD1Binds(fixture.binding);
    const query = `select ${Array.from({ length: D1_BIND_WARN_THRESHOLD }, () => "?").join(",  ")}`;
    const values = Array.from({ length: D1_BIND_WARN_THRESHOLD }, () => "private@example.test");
    const statement = binding.prepare(query);

    statement.bind(...values.slice(1));
    expect(warn).not.toHaveBeenCalled();

    statement.bind(...values);
    expect(warn.mock.calls).toEqual([
      ["[d1-binds]", { count: D1_BIND_WARN_THRESHOLD, sql: query.slice(0, 200) }],
    ]);
  });

  it("redacts inline values and comments from the SQL preview", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const binding = monitorD1Binds(fixture.binding);
    const query = `select 'pri''vate', "private-text", X'cafe', 123, .5e-2, 0xabc, ?
      /* private comment */ -- private note`;
    const values = Array.from({ length: D1_BIND_WARN_THRESHOLD }, () => "private@example.test");

    binding.prepare(query).bind(...values);

    expect(warn.mock.calls).toEqual([
      [
        "[d1-binds]",
        {
          count: D1_BIND_WARN_THRESHOLD,
          sql: "select ?, ?, ?, ?, ?, ?, ?\n      ? ?",
        },
      ],
    ]);
  });

  it("leaves the bind limit to D1", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const binding = monitorD1Binds(fixture.binding);
    const values = Array.from({ length: 100 }, () => 1);
    const query = `select ${values.map(() => "?").join(", ")}`;

    await expect(
      binding
        .prepare(query)
        .bind(...values)
        .raw(),
    ).resolves.toEqual([values]);
    expect(() => binding.prepare(query).bind(...values, 1)).toThrow("too many SQL variables");
    expect(warn.mock.calls.map(([, details]) => details.count)).toEqual([100, 101]);
  });

  it("preserves statement methods and batches bound and unbound statements", async () => {
    const binding = monitorD1Binds(fixture.binding);
    fixture.sqlite.exec("create table d1_bind_test (value text)");
    const insert = binding.prepare("insert into d1_bind_test values (?)").bind("stored");
    const select = binding.prepare("select value from d1_bind_test");
    const filtered = binding
      .prepare("select value from d1_bind_test where value = ?")
      .bind("stored");

    await expect(insert.run()).resolves.toMatchObject({ success: true });
    await expect(filtered.all()).resolves.toMatchObject({ results: [{ value: "stored" }] });
    await expect(filtered.first("value")).resolves.toBe("stored");
    const results = await binding.batch([select, filtered]);
    expect(results.map(({ results }) => results)).toEqual([
      [{ value: "stored" }],
      [{ value: "stored" }],
    ]);
  });

  it("monitors getDb queries through Drizzle run, all and batch", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const db = getDb({ DB: fixture.binding } as Env);
    const items = sqliteTable("d1_bind_test", { value: integer("value") });
    fixture.sqlite.exec("create table d1_bind_test (value integer)");
    const values = Array.from({ length: D1_BIND_WARN_THRESHOLD }, (_, index) => sql`(${index})`);
    const insert = sql`insert into d1_bind_test values ${sql.join(values, sql`, `)}`;
    const select = db
      .select({ count: sql<number>`count(*)`.as("count") })
      .from(items)
      .where(sql`${items.value} in (${sql.join(values, sql`, `)})`);
    const expected = [{ count: D1_BIND_WARN_THRESHOLD }];

    await expect(db.run(insert)).resolves.toMatchObject({ success: true });
    await expect(db.all(select.getSQL())).resolves.toEqual(expected);
    await expect(select).resolves.toEqual(expected);
    await expect(db.batch([select])).resolves.toEqual([expected]);
    expect(warn).toHaveBeenCalledTimes(4);
  });
});
