/**
 * 受講者向け小テスト出題 / 採点 API (旧 get_quiz_for_lesson / submit_quiz_attempt RPC / Issue #23)。
 *
 * セキュリティ要件 (旧 security definer RPC と同じ):
 *   - 出題は is_correct / explanation を含めずサニタイズして返す (カンニング不可)。
 *   - 採点はサーバ側で行い、 受講者は score を改竄できない。
 *   - アクセス可否: ロールによらず published + active enrollment。
 *
 * この 2 本は受講者シェル (`QuizPlayer`) だけが叩く。 staff が編集で使うのは
 * `/api/cms/quiz/by-lesson/:lessonId` (staff 限定) なので、 ここに staff の
 * 抜け道は要らない。 staff が受講者として小テストを解くなら受講登録しておく。
 */

import { Hono } from "hono";
import { and, asc, desc, eq, sql } from "drizzle-orm";

import {
  stages,
  enrollments,
  lessons,
  quizAttemptResults,
  quizAttempts,
  quizOptions,
  quizQuestions,
  quizzes,
  sections,
} from "../db/schema.js";
import { errorResponse, getCaller, ApiError } from "../lib/authz.js";
import type { Caller } from "../lib/authz.js";
import type { Db } from "../db/client.js";
import type { Env } from "../env.js";
import type { LearnerQuizHistory, QuizAnswer } from "@stella/shared/cms/types";
import { LEGACY_TENANT_ID } from "@stella/shared/legacy-tenant";
import { clientIp } from "../lib/audit.js";
import { autoCompleteStagesIfMet } from "../lib/stage-auto-complete.js";
import { noteQuizStumble } from "../lib/discovery-stumble.js";
import { chunk, rowsPerInsert } from "../lib/enrollment-bulk.js";
import { isExactSelection } from "../lib/quiz-grading.js";
import { applyOutcomesToCards } from "../lib/srs-cards.js";

export const quizRoute = new Hono<{ Bindings: Env }>();

/**
 * lesson がアクセス可かを判定する。
 * ロールによらず published かつ当該ステージに active enrollment があること。
 * 可なら属するステージ id を返す (合格時の自動修了判定に使う)。不可なら null。
 */
async function authorizedStageForLesson(
  db: Db,
  caller: Caller,
  lessonId: string,
): Promise<string | null> {
  const rows = await db
    .select({
      status: stages.status,
      stageId: stages.id,
    })
    .from(lessons)
    .innerJoin(sections, eq(sections.id, lessons.sectionId))
    .innerJoin(stages, eq(stages.id, sections.stageId))
    .where(eq(lessons.id, lessonId))
    .limit(1);
  const row = rows[0];
  if (!row) return null;
  if (row.status !== "published") return null;

  const enrolled = await db
    .select({ id: enrollments.id })
    .from(enrollments)
    .where(
      and(
        eq(enrollments.userId, caller.id),
        eq(enrollments.stageId, row.stageId),
        eq(enrollments.status, "active"),
      ),
    )
    .limit(1);
  return enrolled.length > 0 ? row.stageId : null;
}

/**
 * 受講者自身の受験履歴を要約する。
 *
 * 出題と一緒に返して、 再訪時に「合格済み」を復元し、 受験回数の上限も判定できるようにする。
 * 正解は含めない (出題のサニタイズと同じ理由)。
 */
async function loadHistory(db: Db, quizId: string, userId: string): Promise<LearnerQuizHistory> {
  const rows = await db
    .select({
      score: quizAttempts.score,
      maxScore: quizAttempts.maxScore,
      passed: quizAttempts.passed,
      submittedAt: quizAttempts.submittedAt,
    })
    .from(quizAttempts)
    .where(and(eq(quizAttempts.quizId, quizId), eq(quizAttempts.userId, userId)))
    .orderBy(desc(quizAttempts.submittedAt));

  const last = rows[0];
  return {
    attempt_count: rows.length,
    passed: rows.some((r) => r.passed),
    last_score: last?.score ?? null,
    last_max_score: last?.maxScore ?? null,
    last_attempt_at: last ? new Date(last.submittedAt).toISOString() : null,
  };
}

/** 受講者向けの設問を取得する (サニタイズ済み)。 quiz 未作成 / 権限外なら null。 */
quizRoute.get("/api/quiz/for-lesson/:lessonId", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const lessonId = c.req.param("lessonId");

    const quizRows = await db.select().from(quizzes).where(eq(quizzes.lessonId, lessonId)).limit(1);
    const quiz = quizRows[0];
    if (!quiz) return c.json({ quiz: null });

    if ((await authorizedStageForLesson(db, caller, lessonId)) === null) {
      return c.json({ quiz: null });
    }

    const questionRows = await db
      .select({
        id: quizQuestions.id,
        kind: quizQuestions.kind,
        skills: quizQuestions.skills,
        prompt: quizQuestions.prompt,
        body: quizQuestions.body,
        points: quizQuestions.points,
        order: quizQuestions.order,
      })
      .from(quizQuestions)
      .where(eq(quizQuestions.quizId, quiz.id))
      .orderBy(asc(quizQuestions.order), asc(quizQuestions.id));

    const optionRows = await db
      .select({
        id: quizOptions.id,
        questionId: quizOptions.questionId,
        label: quizOptions.label,
        order: quizOptions.order,
      })
      .from(quizOptions)
      .innerJoin(quizQuestions, eq(quizQuestions.id, quizOptions.questionId))
      .where(eq(quizQuestions.quizId, quiz.id))
      .orderBy(asc(quizOptions.order), asc(quizOptions.id));

    const questions = questionRows.map((q) => ({
      id: q.id,
      kind: q.kind,
      skills: q.skills,
      prompt: q.prompt,
      body: q.body,
      points: q.points,
      order: q.order,
      options: optionRows
        .filter((o) => o.questionId === q.id)
        .map((o) => ({ id: o.id, label: o.label, order: o.order })),
    }));

    return c.json({
      quiz: {
        quiz: {
          id: quiz.id,
          lesson_id: quiz.lessonId,
          pass_score: quiz.passScore,
          time_limit_sec: quiz.timeLimitSec,
          max_attempts: quiz.maxAttempts,
        },
        questions,
        history: await loadHistory(db, quiz.id, caller.id),
      },
    });
  } catch (err) {
    return errorResponse(c, err);
  }
});

/** 回答を送信してサーバ採点する。 結果 (点数 / 合否 / 各問正誤 / 解説) を返す。 */
quizRoute.post("/api/quiz/:quizId/attempt", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const quizId = c.req.param("quizId");
    const body = (await c.req.json()) as { answers: QuizAnswer[] };
    const answers = Array.isArray(body.answers) ? body.answers : [];

    const quizRows = await db.select().from(quizzes).where(eq(quizzes.id, quizId)).limit(1);
    const quiz = quizRows[0];
    if (!quiz) throw new ApiError("quiz not found", 404);
    const stageId = await authorizedStageForLesson(db, caller, quiz.lessonId);
    if (stageId === null) {
      throw new ApiError("not authorized for this quiz", 403);
    }

    // 設問 + 正解集合を取得して採点する。
    const questionRows = await db
      .select({
        id: quizQuestions.id,
        points: quizQuestions.points,
        explanation: quizQuestions.explanation,
      })
      .from(quizQuestions)
      .where(eq(quizQuestions.quizId, quizId))
      .orderBy(asc(quizQuestions.order), asc(quizQuestions.id));

    const correctRows = await db
      .select({ questionId: quizOptions.questionId, id: quizOptions.id })
      .from(quizOptions)
      .innerJoin(quizQuestions, eq(quizQuestions.id, quizOptions.questionId))
      .where(and(eq(quizQuestions.quizId, quizId), eq(quizOptions.isCorrect, true)));

    const correctByQuestion = new Map<string, Set<string>>();
    for (const r of correctRows) {
      const set = correctByQuestion.get(r.questionId) ?? new Set<string>();
      set.add(r.id);
      correctByQuestion.set(r.questionId, set);
    }
    const selectedByQuestion = new Map<string, Set<string>>();
    for (const a of answers) {
      selectedByQuestion.set(a.question_id, new Set(a.selected_option_ids ?? []));
    }

    let score = 0;
    let max = 0;
    const results = questionRows.map((q) => {
      max += q.points;
      const correct = correctByQuestion.get(q.id) ?? new Set<string>();
      const selected = selectedByQuestion.get(q.id) ?? new Set<string>();
      const isCorrect = isExactSelection(correct, selected);
      if (isCorrect) score += q.points;
      return {
        question_id: q.id,
        correct: isCorrect,
        correct_option_ids: [...correct],
        explanation: q.explanation,
      };
    });

    const passed = max === 0 ? true : (score * 100) / max >= quiz.passScore;

    // 受験回数の上限 (null は無制限)。 UI 側の制御だけでは直接 POST を防げない。
    //
    // 「件数を数えてから INSERT」 に分けると、 同時に投げられた複数のリクエストが
    // どれも INSERT 前の件数を読んで全部通ってしまう。 1 文の INSERT ... SELECT に
    // 条件を畳み込み、 RETURNING で実際に挿入されたかを判定する。
    // 合格済みの再受験は上限に関係なく許す (成績は下がらない)。
    const attemptId = crypto.randomUUID();
    const insertAttempt = db
      .insert(quizAttempts)
      .select(
        sql`select ${attemptId}, ${LEGACY_TENANT_ID}, ${quizId}, ${caller.id}, ${score}, ${max}, ${passed ? 1 : 0}, ${JSON.stringify(answers)}, ${Date.now()}
          where ${quiz.maxAttempts} is null
             or (select count(*) from quiz_attempts where quiz_id = ${quizId} and user_id = ${caller.id}) < ${quiz.maxAttempts}
             or exists (select 1 from quiz_attempts where quiz_id = ${quizId} and user_id = ${caller.id} and passed = 1)`,
      )
      .returning({ id: quizAttempts.id });

    // 同じ batch 内で受験の行が挿入されたときだけ、採点時の正誤を保存する。
    const insertResults = (rows: Array<{ question_id: string; correct: boolean }>) => {
      const values = rows.map((r) => sql`(${r.question_id}, ${r.correct ? 1 : 0})`);
      return db.insert(quizAttemptResults).select(
        sql`select qa.id, qa.quiz_id, graded.column1, qa.user_id, graded.column2
            from quiz_attempts as qa
            cross join (values ${sql.join(values, sql`, `)}) as graded
            where qa.id = ${attemptId}`,
      );
    };
    const perInsert = rowsPerInsert((n) =>
      insertResults(Array.from({ length: n }, () => ({ question_id: "", correct: false }))),
    );
    const [inserted] = await db.batch([
      insertAttempt,
      ...chunk(results, perInsert).map(insertResults),
    ]);
    if (inserted.length === 0) {
      throw new ApiError("attempt limit reached", 429);
    }

    // 解答済みの設問を SRS カード (デイリー復習) に反映する。 受験そのものは
    // quiz_attempts に残るため review_logs には書かない。 上限 429 で弾かれた
    // 受験は上の throw で到達しない (カウントしない)。
    // 復習カードは副次データであり、本編の受験結果応答を壊さない。
    try {
      await applyOutcomesToCards(
        db,
        caller.id,
        results.map((r) => ({ questionId: r.question_id, correct: r.correct })),
        new Date(),
      );
    } catch (e) {
      // 上のコメントの通り応答は壊さないが、 無言だと D1 障害等に気づけないので記録は残す。
      // 欠けたカードは backfillCards (routes/srs.ts) が次回 /api/srs/today で埋め直す。
      console.error("[quiz] SRS カード反映に失敗", e);
    }

    // つまずき検知 (Phase 4)。同じ小テストを 2 回落としたら「発見教材」のリクエストを
    // 積む。SRS カードと同じく **本編の応答を壊さない付随処理** なので、失敗しても
    // 採点結果はそのまま返す (講師の待ち行列に 1 行載らないだけ)。
    if (!passed) {
      try {
        await noteQuizStumble(db, {
          userId: caller.id,
          quizId,
          lessonId: quiz.lessonId,
        });
      } catch (e) {
        console.error("[quiz] 発見教材リクエストの記録に失敗", e);
      }
    }

    // 合格でこのステージの修了条件が揃ったら自動でクリアにする (修了証の自動発行)。
    // 通常は最後のレッスン完了 (進捗同期) 側で揃うが、全レッスン完了後に残っていた
    // 小テストへ後から合格するケースはここが最後のイベントになる。
    const clearedStages = passed
      ? await autoCompleteStagesIfMet(db, {
          actor: caller,
          userId: caller.id,
          stageIds: [stageId],
          ip: clientIp(c),
        })
      : [];

    return c.json({
      result: { score, max_score: max, passed, results },
      cleared_stages: clearedStages,
    });
  } catch (err) {
    return errorResponse(c, err);
  }
});
