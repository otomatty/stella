import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { expect, it } from "vitest";
import { sqliteD1 } from "../testing/sqlite-d1.js";

const TAG = "0116_drop_prerequisite_exemption";

it("0116 は管理者の免除だけを削除し、腕試しの記録・割り当て・受講登録を残す", () => {
  const { sqlite } = sqliteD1({ beforeMigration: TAG });
  try {
    sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO profiles (id, tenant_id, role, display_name, created_at)
        VALUES ('learner', 'ses', 'student', '受講者', 1);
      INSERT INTO stages (id, tenant_id, slug, title, created_at, updated_at) VALUES
        ('old', 'ses', 'old', '腕試しで開いたステージ', 1, 1),
        ('extra', 'ses', 'extra', '割り当てステージ', 1, 1);
      INSERT INTO groups (id, name, created_at, updated_at) VALUES ('g', 'グループ', 1, 1);
      INSERT INTO group_members (group_id, profile_id, joined_at) VALUES ('g', 'learner', 1);
      INSERT INTO group_stages (group_id, stage_id, due_at, message, exempt)
        VALUES ('g', 'extra', '2026-12-10T00:00:00.000Z', '案内', 1);
      INSERT INTO stage_unlocks (id, tenant_id, user_id, stage_id, via, unlocked_at) VALUES
        ('old-unlock', 'ses', 'learner', 'old', 'skill_check', 2),
        ('staff-unlock', 'ses', 'learner', 'extra', 'staff', 3);
      INSERT INTO enrollments (id, tenant_id, user_id, stage_id, status, enrolled_at)
        VALUES ('started', 'ses', 'learner', 'extra', 'active', 4);
    `);

    const retainedTables = [
      "tenants",
      "profiles",
      "stages",
      "groups",
      "group_members",
      "enrollments",
      "stage_grants",
      "effective_stage_grants",
    ];
    const readRetained = () =>
      retainedTables.map((table) => sqlite.prepare(`SELECT * FROM ${table}`).all());
    const before = readRetained();
    const oldUnlock = sqlite.prepare("SELECT * FROM stage_unlocks WHERE via = 'skill_check'").get();
    const groupStage = sqlite
      .prepare("SELECT group_id, stage_id, due_at, message FROM group_stages")
      .get();
    expect(sqlite.prepare("SELECT COUNT(*) AS n FROM effective_stage_unlocks").get()).toEqual({
      n: 3,
    });

    const migration = readFileSync(new URL(`../../drizzle/${TAG}.sql`, import.meta.url), "utf8");
    for (const statement of migration.split("--> statement-breakpoint")) sqlite.exec(statement);

    expect(sqlite.prepare("SELECT * FROM stage_unlocks").all()).toEqual([oldUnlock]);
    expect(sqlite.prepare("SELECT * FROM group_stages").all()).toEqual([groupStage]);
    expect(
      sqlite.prepare("SELECT name FROM sqlite_master WHERE name = 'effective_stage_unlocks'").get(),
    ).toBeUndefined();
    expect(readRetained()).toEqual(before);
    expect(sqlite.prepare("PRAGMA foreign_key_check").all()).toEqual([]);
  } finally {
    sqlite.close();
  }
});
