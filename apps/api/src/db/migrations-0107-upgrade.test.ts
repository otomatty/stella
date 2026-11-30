import { readFileSync } from "node:fs";
import { URL } from "node:url";
import type { QuizAnswer } from "@stella/shared/cms/types";
import { expect, it } from "vitest";
import { isExactSelection } from "../lib/quiz-grading.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";

const TAG = "0107_quiz_attempt_results";
const migration = readFileSync(new URL(`../../drizzle/${TAG}.sql`, import.meta.url), "utf8");

it("0107 は既存の受験を移行時点の正解で採点し、壊れた answers の受験を除く", () => {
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
        VALUES ('lesson', 'unit', '小テスト', 'quiz', 1, 1);
      INSERT INTO quizzes (id, lesson_id, created_at, updated_at) VALUES ('quiz', 'lesson', 1, 1);
      INSERT INTO quiz_questions (id, quiz_id, kind, created_at, updated_at) VALUES
        ('multiple', 'quiz', 'multiple', 1, 1),
        ('no-correct-options', 'quiz', 'single', 1, 1),
        ('single', 'quiz', 'single', 1, 1);
      INSERT INTO quiz_options (id, question_id, is_correct) VALUES
        ('a', 'single', 1), ('b', 'single', 0),
        ('c', 'multiple', 1), ('d', 'multiple', 1), ('e', 'multiple', 0),
        ('f', 'no-correct-options', 0);
    `);

    const insertAttempt = sqlite.prepare(
      `INSERT INTO quiz_attempts (id, tenant_id, quiz_id, user_id, score, max_score, passed, answers, submitted_at)
       VALUES (?, 'ses', 'quiz', 'learner', 0, 3, 0, ?, 1)`,
    );
    const answer = (question_id: string, ...selected_option_ids: string[]): QuizAnswer => ({
      question_id,
      selected_option_ids,
    });
    const submissions = {
      exact: [answer("single", "a"), answer("multiple", "d", "c"), answer("no-correct-options")],
      partial: [answer("single", "b"), answer("multiple", "c"), answer("no-correct-options", "f")],
      extra: [answer("multiple", "c", "d", "e")],
      unanswered: [answer("single"), answer("multiple"), answer("no-correct-options")],
      repeated: [
        answer("single", "b"),
        answer("single", "a", "a"),
        answer("multiple", "c", "d", "c"),
      ],
      missing: [],
    };
    for (const [id, answers] of Object.entries(submissions)) {
      insertAttempt.run(id, JSON.stringify(answers));
    }
    insertAttempt.run("broken", "[");
    insertAttempt.run("object", "{}");

    sqlite.exec(migration);

    const correctOptions = {
      multiple: new Set(["c", "d"]),
      "no-correct-options": new Set<string>(),
      single: new Set(["a"]),
    };
    const readResults = sqlite.prepare(
      `SELECT quiz_id, question_id, user_id, correct
       FROM quiz_attempt_results WHERE attempt_id = ? ORDER BY question_id`,
    );
    for (const [id, answers] of Object.entries(submissions)) {
      const selected = new Map(answers.map((a) => [a.question_id, new Set(a.selected_option_ids)]));
      expect(readResults.all(id), id).toEqual(
        Object.entries(correctOptions).map(([question_id, correct]) => ({
          quiz_id: "quiz",
          question_id,
          user_id: "learner",
          correct: Number(isExactSelection(correct, selected.get(question_id) ?? new Set())),
        })),
      );
    }
    expect(readResults.all("missing")).toContainEqual({
      quiz_id: "quiz",
      question_id: "no-correct-options",
      user_id: "learner",
      correct: 1,
    });
    expect(readResults.all("broken")).toEqual([]);
    expect(readResults.all("object")).toEqual([]);
  } finally {
    sqlite.close();
  }
});

it("0107 は seed が受験を新しいクイズに付け替えて旧クイズを削除しても正誤を残す", () => {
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
        VALUES ('lesson', 'unit', '小テスト', 'quiz', 1, 1);
      INSERT INTO quizzes (id, lesson_id, created_at, updated_at) VALUES ('old-quiz', 'lesson', 1, 1);
      INSERT INTO quiz_questions (id, quiz_id, kind, created_at, updated_at)
        VALUES ('question', 'old-quiz', 'single', 1, 1);
      INSERT INTO quiz_options (id, question_id, is_correct) VALUES ('option', 'question', 1);
      INSERT INTO quiz_attempts (id, tenant_id, quiz_id, user_id, score, max_score, passed, answers, submitted_at)
        VALUES ('attempt', 'ses', 'old-quiz', 'learner', 1, 1, 1,
          '[{"question_id":"question","selected_option_ids":["option"]}]', 1);
    `);
    sqlite.exec(migration);
    sqlite.exec(`
      INSERT INTO quizzes (id, lesson_id, created_at, updated_at) VALUES ('new-quiz', 'lesson', 1, 1);
      UPDATE quiz_attempts SET quiz_id = 'new-quiz' WHERE quiz_id = 'old-quiz';
      UPDATE quiz_questions SET quiz_id = 'new-quiz' WHERE quiz_id = 'old-quiz';
      DELETE FROM quizzes WHERE id = 'old-quiz';
    `);

    expect(sqlite.prepare("SELECT quiz_id FROM quiz_attempts WHERE id = 'attempt'").get()).toEqual({
      quiz_id: "new-quiz",
    });
    expect(sqlite.prepare("SELECT * FROM quiz_attempt_results").all()).toEqual([
      {
        attempt_id: "attempt",
        quiz_id: "old-quiz",
        question_id: "question",
        user_id: "learner",
        correct: 1,
      },
    ]);
  } finally {
    sqlite.close();
  }
});
