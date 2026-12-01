import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { expect, it } from "vitest";
import { sqliteD1 } from "../testing/sqlite-d1.js";

const TAG = "0110_quiz_question_review";
const migration = readFileSync(new URL(`../../drizzle/${TAG}.sql`, import.meta.url), "utf8");

it("0110 は既存の設問を復習対象にし、カードと解答ログを残す", () => {
  const { sqlite } = sqliteD1({ beforeMigration: TAG });
  try {
    sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO profiles (id, tenant_id, display_name, role, created_at)
        VALUES ('learner', 'ses', '受講者', 'student', 1);
      INSERT INTO stages (id, tenant_id, slug, title, created_at, updated_at)
        VALUES ('stage', 'ses', 'stage', 'ステージ', 1, 1);
      INSERT INTO sections (id, stage_id, title, created_at) VALUES ('unit', 'stage', '単元', 1);
      INSERT INTO lessons (id, section_id, title, type, created_at, updated_at)
        VALUES ('lesson', 'unit', '確認クイズ', 'quiz', 1, 1);
      INSERT INTO quizzes (id, lesson_id, created_at, updated_at) VALUES ('quiz', 'lesson', 1, 1);
      INSERT INTO quiz_questions (id, quiz_id, kind, created_at, updated_at)
        VALUES ('question', 'quiz', 'single', 1, 2);
      INSERT INTO review_cards (id, tenant_id, user_id, question_id, reps, due_date, last_reviewed_at, created_at)
        VALUES ('card', 'ses', 'learner', 'question', 3, '2026-12-02', 100, 1);
      INSERT INTO review_logs (id, tenant_id, user_id, card_id, question_id, correct, answered_at)
        VALUES ('log', 'ses', 'learner', 'card', 'question', 1, 100);
    `);
    const cards = sqlite.prepare("SELECT * FROM review_cards").all();
    const logs = sqlite.prepare("SELECT * FROM review_logs").all();
    sqlite.exec(migration);

    expect(sqlite.prepare("SELECT review_eligible, updated_at FROM quiz_questions").get()).toEqual({
      review_eligible: 1,
      updated_at: 2,
    });
    const column = sqlite.prepare(
      "SELECT * FROM pragma_table_info('quiz_questions') WHERE name = 'review_eligible'",
    );
    expect(column.get()).toMatchObject({ type: "INTEGER", notnull: 1, dflt_value: "1" });
    expect(sqlite.prepare("SELECT * FROM review_cards").all()).toEqual(cards);
    expect(sqlite.prepare("SELECT * FROM review_logs").all()).toEqual(logs);
  } finally {
    sqlite.close();
  }
});
