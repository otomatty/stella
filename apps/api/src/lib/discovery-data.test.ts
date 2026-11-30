import { expect, it } from "vitest";

import { getDb } from "../db/client.js";
import {
  lessons,
  quizOptions,
  quizQuestions,
  quizzes,
  sections,
  stages,
  tenants,
} from "../db/schema.js";
import type { Env } from "../env.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { loadStageQuizQuestionsForCopy } from "./discovery-data.js";

it("1 ステージの 101 問を、各問の選択肢と正解を保って読み込む", async () => {
  const { sqlite, binding } = sqliteD1();
  try {
    const db = getDb({ DB: binding } as Env);
    await db.insert(tenants).values({ id: "ses", name: "SES" });
    await db.insert(stages).values({ id: "stage", slug: "stage", title: "ステージ" });
    await db.insert(sections).values({ id: "unit", stageId: "stage", title: "単元" });
    await db
      .insert(lessons)
      .values({ id: "lesson", sectionId: "unit", title: "クイズ", type: "quiz" });
    await db.insert(quizzes).values({ id: "quiz", lessonId: "lesson" });

    const expected = [];
    for (let n = 1; n <= 101; n++) {
      const id = `question-${n}`;
      const prompt = `設問 ${n}`;
      const options = [
        { id: `${id}-a`, label: `正解 ${n}`, correct: true },
        { id: `${id}-b`, label: `不正解 ${n}`, correct: false },
      ];
      await db.insert(quizQuestions).values({ id, quizId: "quiz", kind: "single", prompt });
      await db.insert(quizOptions).values(
        options.map(({ correct, ...option }, order) => ({
          ...option,
          questionId: id,
          isCorrect: correct,
          order,
        })),
      );
      expected.push([id, { id, prompt, options }] as const);
    }

    const questions = await loadStageQuizQuestionsForCopy(db, "stage");
    expect(questions).toHaveLength(101);
    expect(new Map(questions.map((question) => [question.id, question]))).toEqual(
      new Map(expected),
    );
  } finally {
    sqlite.close();
  }
});
