import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { expect, it } from "vitest";
import { sqliteD1 } from "../testing/sqlite-d1.js";

const TAG = "0102_group_weekly_goals";
const migration = readFileSync(new URL(`../../drizzle/${TAG}.sql`, import.meta.url), "utf8");

it("0102 は既存グループを保ち、週次目標と結果の制約・削除を適用する", () => {
  const { sqlite } = sqliteD1({ beforeMigration: TAG });
  try {
    sqlite.exec(`
      insert into tenants (id, name, created_at, updated_at) values ('ses', 'SES', 1, 1);
      insert into profiles (id, tenant_id, display_name, role, created_at)
        values ('admin', 'ses', 'Admin', 'admin', 1);
      insert into groups (id, name, share_activity, created_at, updated_at)
        values ('group', 'Group', 1, 1, 1);
    `);
    sqlite.exec(migration);
    expect(sqlite.prepare("select id, share_activity from groups").get()).toEqual({
      id: "group",
      share_activity: 1,
    });
    expect(sqlite.prepare("select * from group_weekly_goals").all()).toEqual([]);
    expect(sqlite.prepare("select * from group_weekly_goal_results").all()).toEqual([]);
    sqlite.exec(`
      insert into group_weekly_goals values ('group', '2026-11-23', 1000, 'admin', 1);
      insert into group_weekly_goals values ('group', '2026-11-30', null, 'admin', 2);
      insert into group_weekly_goal_results values ('group', '2026-11-23', 1000, 7, null, 2);
    `);
    for (const target of [0, 1001]) {
      expect(() =>
        sqlite.prepare("update group_weekly_goals set target = ?").run(target),
      ).toThrow();
    }
    expect(() =>
      sqlite.exec(`
      insert into group_weekly_goals values ('group', '2026-11-23', 1, null, 1)
    `),
    ).toThrow();
    expect(() =>
      sqlite.exec(`
      insert into group_weekly_goal_results values ('group', '2026-11-23', 1, 1, null, null)
    `),
    ).toThrow();
    sqlite.exec("delete from profiles where id = 'admin'");
    expect(sqlite.prepare("select distinct set_by from group_weekly_goals").all()).toEqual([
      { set_by: null },
    ]);
    sqlite.exec("delete from groups where id = 'group'");
    expect(sqlite.prepare("select * from group_weekly_goals").all()).toEqual([]);
    expect(sqlite.prepare("select * from group_weekly_goal_results").all()).toEqual([]);
  } finally {
    sqlite.close();
  }
});
