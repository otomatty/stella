import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { expect, it } from "vitest";
import { sqliteD1, sqliteNow } from "../testing/sqlite-d1.js";

const TAG = "0109_training";
const migration = readFileSync(new URL(`../../drizzle/${TAG}.sql`, import.meta.url), "utf8");

it("0109 は復習と小テストの誤答を受講者と設問ごとに集計し、直近が誤答のカードを特訓中にする", () => {
  const { sqlite } = sqliteD1({ beforeMigration: TAG });
  try {
    sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO profiles (id, tenant_id, display_name, role, created_at)
        VALUES ('learner', 'ses', '受講者', 'student', 1), ('other', 'ses', '別の受講者', 'student', 1);
      INSERT INTO stages (id, tenant_id, slug, title, created_at, updated_at)
        VALUES ('stage', 'ses', 'stage', 'ステージ', 1, 1);
      INSERT INTO sections (id, stage_id, title, created_at) VALUES ('unit', 'stage', '単元', 1);
      INSERT INTO lessons (id, section_id, title, type, created_at, updated_at)
        VALUES ('lesson', 'unit', '小テスト', 'quiz', 1, 1);
      INSERT INTO quizzes (id, lesson_id, created_at, updated_at) VALUES ('quiz', 'lesson', 1, 1);
      INSERT INTO quiz_questions (id, quiz_id, kind, created_at, updated_at) VALUES
        ('q1', 'quiz', 'single', 1, 1), ('q2', 'quiz', 'single', 1, 1), ('q3', 'quiz', 'single', 1, 1);
      INSERT INTO review_cards (id, tenant_id, user_id, question_id, reps, due_date, last_reviewed_at, created_at)
        VALUES ('training', 'ses', 'learner', 'q1', 0, '2026-12-02', 100, 1),
               ('corrected', 'ses', 'learner', 'q2', 1, '2026-12-02', 100, 1),
               ('fresh', 'ses', 'learner', 'q3', 1, '2026-12-02', 100, 1),
               ('other-card', 'ses', 'other', 'q1', 0, '2026-12-02', 100, 1);
      INSERT INTO review_logs (id, tenant_id, user_id, card_id, question_id, correct, answered_at)
        VALUES ('wrong-1', 'ses', 'learner', 'training', 'q1', 0, 30),
               ('wrong-2', 'ses', 'learner', 'corrected', 'q2', 0, 80),
               ('right', 'ses', 'learner', 'corrected', 'q2', 1, 100),
               ('other-wrong', 'ses', 'other', 'other-card', 'q1', 0, 90);
      INSERT INTO quiz_attempts (id, tenant_id, quiz_id, user_id, score, max_score, passed, submitted_at)
        VALUES ('attempt', 'ses', 'quiz', 'learner', 1, 3, 0, 50);
      INSERT INTO quiz_attempt_results (attempt_id, quiz_id, question_id, user_id, correct)
        VALUES ('attempt', 'quiz', 'q1', 'learner', 0),
               ('attempt', 'quiz', 'q2', 'learner', 0),
               ('attempt', 'quiz', 'q3', 'learner', 1);
    `);
    const migrationStart = sqliteNow(sqlite);
    sqlite.exec(migration);
    const migrationEnd = sqliteNow(sqlite);

    const card = sqlite.prepare(
      `SELECT lapses, last_lapse_at, recent_outcomes, streak_days, last_correct_date,
              training_since, mastered_at FROM review_cards WHERE id = ?`,
    );
    const defaults = {
      lapses: 0,
      last_lapse_at: null,
      recent_outcomes: "",
      streak_days: 0,
      last_correct_date: null,
      training_since: null,
      mastered_at: null,
    };
    const training = card.get("training");
    expect(training).toEqual({
      ...defaults,
      lapses: 2,
      last_lapse_at: 50,
      training_since: expect.any(Number),
    });
    const trainingSince = Number(training?.training_since);
    expect(trainingSince).toBeGreaterThanOrEqual(migrationStart);
    expect(trainingSince).toBeLessThanOrEqual(migrationEnd);
    expect(card.get("corrected")).toEqual({ ...defaults, lapses: 2, last_lapse_at: 80 });
    expect(card.get("other-card")).toEqual({ ...defaults, lapses: 1, last_lapse_at: 90 });
    expect(card.get("fresh")).toEqual(defaults);
    expect(sqlite.prepare("SELECT DISTINCT source FROM review_logs").all()).toEqual([
      { source: "daily" },
    ]);
    for (const source of ["training", "retry", "relearn"]) {
      sqlite.prepare("UPDATE review_logs SET source = ? WHERE id = 'right'").run(source);
      expect(sqlite.prepare("SELECT source FROM review_logs WHERE id = 'right'").get()).toEqual({
        source,
      });
    }
    expect(() => sqlite.exec("UPDATE review_logs SET source = 'invalid'")).toThrow(/CHECK/);
    expect(sqlite.prepare("SELECT DISTINCT material_lesson_ids FROM quiz_questions").all()).toEqual(
      [{ material_lesson_ids: "[]" }],
    );
    expect(
      sqlite
        .prepare("PRAGMA index_info(review_cards_user_training_idx)")
        .all()
        .map((r) => r.name),
    ).toEqual(["user_id", "training_since"]);
  } finally {
    sqlite.close();
  }
});
