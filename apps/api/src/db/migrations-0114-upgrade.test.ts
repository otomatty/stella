import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { expect, it } from "vitest";
import { sqliteD1 } from "../testing/sqlite-d1.js";

const TAG = "0114_drop_assignments";
const migration = readFileSync(new URL(`../../drizzle/${TAG}.sql`, import.meta.url), "utf8");

it("0114 は旧演習の表を削除し、提出レッスンと提出の assignment_id を残す", () => {
  const { sqlite } = sqliteD1({ beforeMigration: TAG });
  try {
    sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO profiles (id, tenant_id, display_name, role, created_at)
        VALUES ('learner', 'ses', '受講者', 'student', 1);
      INSERT INTO stages (id, tenant_id, slug, title, created_at, updated_at)
        VALUES ('stage', 'ses', 'stage', 'ステージ', 1, 1);
      INSERT INTO sections (id, stage_id, title, created_at) VALUES ('unit', 'stage', '単元', 1);
      INSERT INTO assignments
        (id, tenant_id, stage, chapter_id, title, description, language, test_kind, created_at, updated_at)
        VALUES ('assignment', 'ses', 'stage', 'unit', '旧演習', '演習の説明', 'javascript', 'function', 1, 1);
      INSERT INTO lessons (id, section_id, title, type, assignment_id, created_at, updated_at)
        VALUES ('lesson', 'unit', '提出レッスン', 'assignment', 'assignment', 1, 1);
      INSERT INTO submissions
        (id, tenant_id, student_id, lesson_id, assignment_id, stage_title, assignment_title, code, submitted_at, grading_summary)
        VALUES ('submission', 'ses', 'learner', 'lesson', 'assignment', 'ステージ', '提出レッスン', 'code', 2, '{}');
    `);

    sqlite.exec(migration);

    expect(
      sqlite
        .prepare("SELECT name FROM sqlite_schema WHERE type = 'table' AND name = 'assignments'")
        .get(),
    ).toBeUndefined();
    expect(sqlite.prepare("SELECT id, assignment_id FROM lessons").all()).toEqual([
      { id: "lesson", assignment_id: "assignment" },
    ]);
    expect(
      sqlite.prepare("SELECT id, assignment_id, grading_summary FROM submissions").all(),
    ).toEqual([{ id: "submission", assignment_id: "assignment", grading_summary: "{}" }]);
  } finally {
    sqlite.close();
  }
});
