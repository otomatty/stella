import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { expect, it } from "vitest";
import { sqliteD1 } from "../testing/sqlite-d1.js";

const TAG = "0117_placement_tests";

it("0117 は既存の解放を残し、飛び級テストと受験記録の参照と削除を強制する", () => {
  const { sqlite } = sqliteD1({ beforeMigration: TAG });
  try {
    sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO profiles (id, tenant_id, role, display_name, created_at)
        VALUES ('learner', 'ses', 'student', '受講者', 1);
      INSERT INTO stages (id, tenant_id, slug, title, created_at, updated_at) VALUES
        ('old', 'ses', 'old', '旧ステージ', 1, 1),
        ('jump', 'ses', 'jump', '飛び級先', 1, 1);
      INSERT INTO stage_unlocks (id, tenant_id, user_id, stage_id, via, unlocked_at)
        VALUES ('old-unlock', 'ses', 'learner', 'old', 'skill_check', 2);
    `);
    const migration = readFileSync(new URL(`../../drizzle/${TAG}.sql`, import.meta.url), "utf8");
    for (const statement of migration.split("--> statement-breakpoint")) sqlite.exec(statement);

    const active = (id: string) => `
      INSERT INTO placement_attempts (id, user_id, stage_id, status, quiz_score, quiz_max, quiz_answers, started_at)
        VALUES ('${id}', 'learner', 'jump', 'code', 5, 5, '[]', 2);
    `;
    sqlite.exec(`
      INSERT INTO placement_tests VALUES ('jump', 0.8, '[]', 'hash', 1);
      INSERT INTO placement_questions VALUES ('q', 'jump', 0, 'single', 'Question', '', 1);
      INSERT INTO placement_options VALUES ('o', 'q', 'Option', 1, 0);
      ${active("attempt")}
      INSERT INTO stage_unlocks (id, tenant_id, user_id, stage_id, via, unlocked_at)
        VALUES ('new-unlock', 'ses', 'learner', 'jump', 'placement', 3);
    `);
    expect(() => sqlite.exec(active("duplicate"))).toThrow("UNIQUE");
    expect(sqlite.prepare("SELECT via FROM stage_unlocks ORDER BY unlocked_at").all()).toEqual([
      { via: "skill_check" },
      { via: "placement" },
    ]);
    sqlite.exec("DELETE FROM profiles WHERE id = 'learner';");
    expect(sqlite.prepare("SELECT id FROM placement_attempts").all()).toEqual([]);
    expect(sqlite.prepare("SELECT id FROM placement_options").all()).toEqual([{ id: "o" }]);
    sqlite.exec("DELETE FROM stages WHERE id = 'jump';");
    expect(sqlite.prepare("SELECT stage_id FROM placement_tests").all()).toEqual([]);
    expect(sqlite.prepare("SELECT id FROM placement_questions").all()).toEqual([]);
    expect(sqlite.prepare("SELECT id FROM placement_options").all()).toEqual([]);
    expect(sqlite.prepare("PRAGMA foreign_key_check").all()).toEqual([]);
  } finally {
    sqlite.close();
  }
});
