import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { expect, it } from "vitest";
import { sqliteD1 } from "../testing/sqlite-d1.js";

const TAG = "0113_drop_discovery";
const migration = readFileSync(new URL(`../../drizzle/${TAG}.sql`, import.meta.url), "utf8");

it("0113 は発見教材の表を削除し、ステージ・プロフィール・小テストの受験記録を残す", () => {
  const { sqlite } = sqliteD1({ beforeMigration: TAG });
  try {
    expect(sqlite.prepare("pragma foreign_keys").get()).toEqual({ foreign_keys: 1 });
    sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO profiles (id, tenant_id, display_name, role, created_at)
        VALUES ('learner', 'ses', '受講者', 'student', 1);
      INSERT INTO stages (id, tenant_id, slug, title, created_at, updated_at)
        VALUES ('stage', 'ses', 'stage', 'ステージ', 1, 1);
      INSERT INTO sections (id, stage_id, title, created_at) VALUES ('unit', 'stage', '単元', 1);
      INSERT INTO lessons (id, section_id, title, type, created_at, updated_at)
        VALUES ('lesson', 'unit', '小テスト', 'quiz', 1, 1);
      INSERT INTO quizzes (id, lesson_id, created_at, updated_at) VALUES ('quiz', 'lesson', 1, 1);
      INSERT INTO quiz_attempts (id, tenant_id, quiz_id, user_id, score, max_score, passed, submitted_at)
        VALUES ('quiz-attempt', 'ses', 'quiz', 'learner', 1, 1, 1, 1);
      INSERT INTO discovery_requests (id, tenant_id, stage_id, topic, created_at)
        VALUES ('request', 'ses', 'stage', '小テスト', 1);
      INSERT INTO discovery_materials (id, tenant_id, stage_id, title, request_id, created_at)
        VALUES ('material', 'ses', 'stage', '教材', 'request', 1);
      INSERT INTO discovery_attempts
        (id, tenant_id, user_id, material_id, score, max_score, percent, passed, submitted_at)
        VALUES ('attempt', 'ses', 'learner', 'material', 1, 1, 100, 1, 1);
    `);
    const stages = sqlite.prepare("SELECT * FROM stages");
    const profiles = sqlite.prepare("SELECT * FROM profiles");
    const quizAttempts = sqlite.prepare("SELECT * FROM quiz_attempts");
    const otherSchema = sqlite.prepare(`
      SELECT * FROM sqlite_master
        WHERE NOT (
          type IN ('table', 'index')
          AND tbl_name IN ('discovery_attempts', 'discovery_materials', 'discovery_requests')
        )
        ORDER BY name
    `);
    const before = {
      stages: stages.all(),
      profiles: profiles.all(),
      quizAttempts: quizAttempts.all(),
      schema: otherSchema.all(),
    };

    for (const statement of migration.split("--> statement-breakpoint")) sqlite.exec(statement);

    const tables = sqlite.prepare(`
      SELECT name FROM sqlite_schema WHERE type = 'table'
        AND name IN ('discovery_attempts', 'discovery_materials', 'discovery_requests')
    `);
    expect(tables.all()).toEqual([]);
    expect(otherSchema.all()).toEqual(before.schema);
    expect(stages.all()).toEqual(before.stages);
    expect(profiles.all()).toEqual(before.profiles);
    expect(quizAttempts.all()).toEqual(before.quizAttempts);
    expect(sqlite.prepare("PRAGMA foreign_key_check").all()).toEqual([]);
  } finally {
    sqlite.close();
  }
});
