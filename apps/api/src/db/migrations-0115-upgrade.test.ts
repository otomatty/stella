import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { expect, it } from "vitest";
import { sqliteD1 } from "../testing/sqlite-d1.js";

const TAG = "0115_drop_submission_grading_summary";
const migration = readFileSync(new URL(`../../drizzle/${TAG}.sql`, import.meta.url), "utf8");

it("0115 は採点のまとめだけを削除し、提出と索引・トリガーを残す", () => {
  const { sqlite } = sqliteD1({ beforeMigration: TAG });
  try {
    sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO submissions
        (id, tenant_id, assignment_id, stage_title, assignment_title, code, status, submitted_at, grading_summary)
        VALUES ('graded', 'ses', 'old-exercise', 'ステージ', '旧演習', 'graded code', 'passed', 2, '{}');
      INSERT INTO submissions
        (id, tenant_id, assignment_id, stage_title, assignment_title, code, status, submitted_at)
        VALUES ('ungraded', 'ses', 'lesson', 'ステージ', '提出レッスン', 'ungraded code', 'pending', 3);
    `);

    const selectSubmissions = "SELECT * FROM submissions ORDER BY id";
    const rowsBefore = sqlite.prepare(selectSubmissions).all();
    expect(rowsBefore.map((row) => row.grading_summary)).toEqual(["{}", null]);
    const expectedRows = rowsBefore.map(({ grading_summary: _gradingSummary, ...row }) => row);
    const schemaObjects = sqlite.prepare(`
      SELECT type, name FROM sqlite_schema
      WHERE tbl_name = 'submissions' AND type IN ('trigger', 'index')
      ORDER BY type, name
    `);
    const objectsBefore = schemaObjects.all();
    expect(objectsBefore).toEqual(
      expect.arrayContaining([
        { type: "trigger", name: "integration_task_passed_insert" },
        { type: "index", name: "submissions_tenant_student_assignment_idx" },
      ]),
    );

    sqlite.exec(migration);

    expect(
      sqlite
        .prepare("SELECT name FROM pragma_table_info('submissions') WHERE name = 'grading_summary'")
        .get(),
    ).toBeUndefined();
    expect(sqlite.prepare(selectSubmissions).all()).toEqual(expectedRows);
    expect(schemaObjects.all()).toEqual(objectsBefore);
  } finally {
    sqlite.close();
  }
});
