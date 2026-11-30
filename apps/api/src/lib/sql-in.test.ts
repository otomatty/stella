import { inArray, notInArray, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/d1";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { inIds, inSubquery, notInIds, notInSubquery } from "./sql-in.js";

const items = sqliteTable("sql_in_test_items", {
  id: integer("id").primaryKey(),
  label: text("label").notNull(),
});

let database: ReturnType<typeof sqliteD1>;
let db: ReturnType<typeof drizzle>;

beforeEach(() => {
  database = sqliteD1();
  db = drizzle(database.binding);
  database.sqlite.exec(`
    create table sql_in_test_items (id integer primary key, label text not null);
    insert into sql_in_test_items values (1, 'a'), (2, 'b'), (3, 'c');
  `);
});

afterEach(() => database.sqlite.close());

describe("ID predicates", () => {
  it("binds 1,000 string IDs as one parameter", async () => {
    const labels = ["b", ...Array.from({ length: 999 }, (_, index) => `missing-${index}`)];
    const query = db.select().from(items).where(inIds(items.label, labels));

    expect(query.toSQL().params).toEqual([JSON.stringify(labels)]);
    await expect(query).resolves.toEqual([{ id: 2, label: "b" }]);
  });

  it("matches Drizzle's IN and NOT IN for string and numeric IDs", async () => {
    const select = () => db.select().from(items).orderBy(items.id);
    const labels = ["c", "missing", "a", "a"] as const;
    const ids = [3, 999, 1, 1];

    expect(await select().where(inIds(items.label, labels))).toEqual(
      await select().where(inArray(items.label, labels)),
    );
    expect(await select().where(notInIds(items.label, labels))).toEqual(
      await select().where(notInArray(items.label, [...labels])),
    );
    expect(await select().where(inIds(items.id, ids))).toEqual(
      await select().where(inArray(items.id, ids)),
    );
    expect(await select().where(notInIds(items.id, ids))).toEqual(
      await select().where(notInArray(items.id, ids)),
    );
  });

  it("matches no rows for empty IN and all rows for empty NOT IN", async () => {
    const select = () => db.select().from(items).orderBy(items.id);

    await expect(select().where(inIds(items.id, []))).resolves.toEqual([]);
    await expect(select().where(notInIds(items.id, []))).resolves.toEqual(await select());
  });

  it("uses the rows returned by a subquery as the candidates", async () => {
    const candidates = db.select({ id: items.id }).from(items).where(sql`${items.id} = ${2}`);
    const select = () => db.select({ id: items.id }).from(items).orderBy(items.id);

    await expect(select().where(inSubquery(items.id, candidates))).resolves.toEqual([{ id: 2 }]);
    await expect(select().where(notInSubquery(items.id, candidates))).resolves.toEqual([
      { id: 1 },
      { id: 3 },
    ]);
  });
});
