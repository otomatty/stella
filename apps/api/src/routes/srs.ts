/**
 * デイリー復習 (SRS) API。 特訓の一覧と出題は routes/srs-training.ts。
 *
 * ルート名は `srs` で、管理者の課題レビュー (`/review-queue`) と区別する。
 * 受講者は自分のカードのみ参照でき、出題は is_correct / explanation を
 * 含めない (quiz.ts と同じサニタイズ)。 復習は quiz_attempts に書かず、 quizzes.max_attempts
 * も消費しない。
 */

import {
  and,
  asc,
  count,
  eq,
  exists,
  getTableColumns,
  gt,
  gte,
  inArray,
  isNotNull,
  isNull,
  lt,
  lte,
  notExists,
  or,
  sql,
} from "drizzle-orm";
import { Hono } from "hono";
import type { QuizAnswer } from "@stella/shared/cms/types";
import { LEGACY_TENANT_ID } from "@stella/shared/legacy-tenant";
import {
  allocateDailyReview,
  READING_SLOT_MAX,
  reviewSlotOf,
  SLOT_MAX,
  SLOT_MIN,
  TRAINING_DAILY_SHARE,
} from "@stella/shared/srs/training";
import {
  SRS_CARD_QUESTION_PREFIX,
  type SrsAnswerMode,
  type SrsAnswerResult,
  type SrsTodayQuestion,
  type SrsTodaySummary,
} from "@stella/shared/srs/types";
import { addStudyDays, studyDateStartMs } from "@stella/shared/study/activity";

import type { Env } from "../env.js";
import { quizAttempts, quizOptions, quizQuestions, reviewCards, reviewLogs } from "../db/schema.js";
import { ApiError, errorResponse, getCaller } from "../lib/authz.js";
import { inIds } from "../lib/sql-in.js";
import type { Caller } from "../lib/authz.js";
import { chunk } from "../lib/enrollment-bulk.js";
import { isExactSelection } from "../lib/quiz-grading.js";
import { selectAccessibleCards } from "../lib/srs-access.js";
import { answerCard, applyOutcomesToCards, type AnsweredCard } from "../lib/srs-cards.js";
import {
  inTraining,
  isReadingQuestionId,
  loadMaterials,
  loadQuestions,
  materialsInQuestionOrder,
  queueCardFields,
  readingQuestionOf,
  sourceFields,
  sourceOf,
} from "../lib/srs-queries.js";
import type { Db } from "../db/client.js";

export const srsRoute = new Hono<{ Bindings: Env }>();

const TRAINING_SLOT_MAX = Math.floor(SLOT_MAX * TRAINING_DAILY_SHARE);

/**
 * 過去のクイズ受験からカードを遅延生成する (機能リリース前からの利用者と、
 * クイズ側のカード反映が部分失敗したときのリカバリを兼ねる)。
 *
 * 各クイズの最新受験のうち、 **まだカード化されていない解答済み設問だけ** を埋める。
 * 「カードが 1 枚でもあれば全体をスキップ」にすると、 リリース後に先に新しいクイズを
 * 解いたユーザーの過去受験分が永久に欠落するため、 設問単位で差分を見る。
 * ステージの設問だけを扱う (本と記事のカードはクイズの受験時に作る。過去の受験からは補完しない)。
 * 当時の answers に無い設問 (受験後に追加された設問・未解答) はカード化しない。
 * 受験後に更新された設問も除く。同じ ID に別の設問が入ることがあり、旧版の解答では採点できない。
 * 欠落が無ければ軽い 2 クエリで抜けるので毎回呼んでよい。
 */
async function backfillCards(db: Db, caller: Caller): Promise<void> {
  const attempts = await db
    .select({
      quizId: quizAttempts.quizId,
      answers: quizAttempts.answers,
      submittedAt: quizAttempts.submittedAt,
    })
    .from(quizAttempts)
    .where(eq(quizAttempts.userId, caller.id))
    .orderBy(asc(quizAttempts.submittedAt));
  if (attempts.length === 0) return;

  const cardedRows = await db
    .select({ questionId: reviewCards.questionId })
    .from(reviewCards)
    .where(and(eq(reviewCards.userId, caller.id), isNotNull(reviewCards.questionId)));
  const carded = new Set(cardedRows.flatMap((r) => (r.questionId ? [r.questionId] : [])));

  // 昇順に舐めて Map を上書きすると各クイズの最新受験だけ残る。
  const latestByQuiz = new Map<string, (typeof attempts)[number]>();
  for (const a of attempts) latestByQuiz.set(a.quizId, a);

  // 未カード化の解答を含むクイズだけを対象にする。
  const targetByQuiz = new Map<string, (typeof attempts)[number]>();
  for (const [quizId, attempt] of latestByQuiz) {
    const answers = (Array.isArray(attempt.answers) ? attempt.answers : []) as QuizAnswer[];
    if (answers.some((a) => !carded.has(a.question_id))) targetByQuiz.set(quizId, attempt);
  }
  if (targetByQuiz.size === 0) return;
  const quizIds = [...targetByQuiz.keys()];

  // D1 のバインド上限があるため、 quizIds を chunk してクエリを分ける
  // (100 以上のクイズを受験済みだと inArray 1 発では落ちる)。
  const questionRows: Array<{ id: string; quizId: string; updatedAt: Date }> = [];
  const correctRows: Array<{ questionId: string; id: string }> = [];
  for (const idsChunk of chunk(quizIds, 50)) {
    questionRows.push(
      ...(await db
        .select({
          id: quizQuestions.id,
          quizId: quizQuestions.quizId,
          updatedAt: quizQuestions.updatedAt,
        })
        .from(quizQuestions)
        .where(and(inIds(quizQuestions.quizId, idsChunk), eq(quizQuestions.reviewEligible, true)))),
    );
    correctRows.push(
      ...(await db
        .select({ questionId: quizOptions.questionId, id: quizOptions.id })
        .from(quizOptions)
        .innerJoin(quizQuestions, eq(quizQuestions.id, quizOptions.questionId))
        .where(and(inIds(quizQuestions.quizId, idsChunk), eq(quizOptions.isCorrect, true)))),
    );
  }
  const questionsById = new Map(questionRows.map((q) => [q.id, q]));
  const correctByQuestion = new Map<string, Set<string>>();
  for (const r of correctRows) {
    const set = correctByQuestion.get(r.questionId) ?? new Set<string>();
    set.add(r.id);
    correctByQuestion.set(r.questionId, set);
  }

  for (const [quizId, attempt] of targetByQuiz) {
    const answers = (Array.isArray(attempt.answers) ? attempt.answers : []) as QuizAnswer[];
    const selectedByQuestion = new Map<string, Set<string>>();
    for (const a of answers) {
      selectedByQuestion.set(a.question_id, new Set(a.selected_option_ids ?? []));
    }
    // 解答済み・未カード化・現存する設問だけ。 削除済み設問の解答は捨てる。
    const outcomes = [...selectedByQuestion].flatMap(([questionId, sel]) => {
      if (carded.has(questionId)) return [];
      const question = questionsById.get(questionId);
      if (question?.quizId !== quizId || question.updatedAt > attempt.submittedAt) return [];
      return [
        {
          questionId,
          correct: isExactSelection(correctByQuestion.get(questionId) ?? new Set<string>(), sel),
        },
      ];
    });
    if (outcomes.length === 0) continue;
    await applyOutcomesToCards(db, caller.id, outcomes, attempt.submittedAt);
  }
}

const dueOrder = [asc(reviewCards.dueDate), asc(reviewCards.id)];

function eveningRelearnLogs(db: Db, startsAt: Date, endsAt: Date) {
  return db
    .select({ id: reviewLogs.id })
    .from(reviewLogs)
    .where(
      and(
        eq(reviewLogs.cardId, reviewCards.id),
        eq(reviewLogs.source, "relearn"),
        gte(reviewLogs.answeredAt, startsAt),
        lt(reviewLogs.answeredAt, endsAt),
      ),
    );
}

function morningMistakes(db: Db, dayStart: Date, eveningStart: Date) {
  return db
    .select({ id: reviewLogs.id })
    .from(reviewLogs)
    .where(
      and(
        eq(reviewLogs.cardId, reviewCards.id),
        eq(reviewLogs.source, "daily"),
        eq(reviewLogs.correct, false),
        gte(reviewLogs.answeredAt, dayStart),
        lt(reviewLogs.answeredAt, eveningStart),
      ),
    );
}

/** 朝・夜の回ごとに出題し、夜は朝に間違えた問題から始める。 */
srsRoute.get("/api/srs/today", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const { slot, studyDate: today, startsAt, endsAt } = reviewSlotOf(new Date());
    const dayStart = new Date(studyDateStartMs(today));
    const dayEnd = new Date(studyDateStartMs(addStudyDays(today, 1)));

    await backfillCards(db, caller);
    const alreadyRelearned =
      slot === "evening" ? exists(eveningRelearnLogs(db, startsAt, endsAt)) : sql`0`;

    const [[answers], due, [training]] = await Promise.all([
      db
        .select({
          today: count(),
          slot: sql<number>`count(*) filter (where ${gte(reviewLogs.answeredAt, startsAt)} and ${lt(reviewLogs.answeredAt, endsAt)})`,
          // 本と記事のログは question_id が NULL。夜の解き直し (relearn) は読書の 4 問の枠の外
          // なので、通常の復習 (daily) のログだけを数える。
          reading: sql<number>`count(*) filter (where ${isNull(reviewLogs.questionId)} and ${eq(reviewLogs.source, "daily")} and ${gte(reviewLogs.answeredAt, startsAt)} and ${lt(reviewLogs.answeredAt, endsAt)})`,
        })
        .from(reviewLogs)
        .leftJoin(quizQuestions, eq(quizQuestions.id, reviewLogs.questionId))
        .where(
          and(
            eq(reviewLogs.userId, caller.id),
            or(isNull(reviewLogs.questionId), eq(quizQuestions.reviewEligible, true)),
            inArray(reviewLogs.source, ["daily", "relearn"]),
            gte(reviewLogs.answeredAt, dayStart),
            lt(reviewLogs.answeredAt, dayEnd),
          ),
        ),
      selectAccessibleCards(
        db,
        caller,
        {
          ...queueCardFields,
          alreadyRelearned: alreadyRelearned.mapWith(Boolean),
        },
        lte(reviewCards.dueDate, today),
      ).orderBy(...dueOrder),
      selectAccessibleCards(db, caller, { n: count() }, inTraining),
    ]);

    const capacity = Math.max(0, SLOT_MAX - answers.slot);
    const relearn =
      slot === "evening" && capacity > 0
        ? await selectAccessibleCards(
            db,
            caller,
            queueCardFields,
            and(
              exists(morningMistakes(db, dayStart, startsAt)),
              notExists(eveningRelearnLogs(db, startsAt, endsAt)),
            ),
          )
            .orderBy(...dueOrder)
            .limit(capacity)
        : [];
    const relearnIds = new Set(relearn.map((card) => card.questionId));

    // 朝の誤答の解き直しは、通常の復習の枠と重複させない。
    const remainingDue = due.filter(
      (card) => !card.alreadyRelearned && !relearnIds.has(card.questionId),
    );
    // 解き直しの読書カードは枠から差し引かない (relearn は 4 問の枠の外)。
    const readingInSlot = answers.reading;
    const picked = [
      ...relearn,
      ...allocateDailyReview({
        trainingDue: remainingDue.filter((card) => card.trainingSince !== null),
        otherDue: remainingDue.filter((card) => card.trainingSince === null),
        capacity: capacity - relearn.length,
        trainingMax: TRAINING_SLOT_MAX,
        // 本と記事は各回 4 問まで。ステージの問題が足りない回は超えて埋める。
        isReading: (card) => isReadingQuestionId(card.questionId),
        readingMax: Math.max(0, READING_SLOT_MAX - readingInSlot),
      }),
    ];

    const shortfall = SLOT_MIN - answers.slot - picked.length;
    if (shortfall > 0) {
      // カードを更新しない解き直しも、今日解いた設問として前倒しから外す。
      const answersForCard = db
        .select({ id: reviewLogs.id })
        .from(reviewLogs)
        .where(
          and(
            eq(reviewLogs.cardId, reviewCards.id),
            gte(reviewLogs.answeredAt, dayStart),
            lt(reviewLogs.answeredAt, dayEnd),
          ),
        );
      const fill = await selectAccessibleCards(
        db,
        caller,
        queueCardFields,
        and(
          gt(reviewCards.dueDate, today),
          lt(reviewCards.lastReviewedAt, dayStart),
          notExists(answersForCard),
        ),
      )
        .orderBy(...dueOrder)
        .limit(shortfall);
      picked.push(...fill);
    }

    const review: SrsTodaySummary<SrsTodayQuestion> = {
      questions: (await loadQuestions(db, caller.id, picked)).map((question) => ({
        ...question,
        relearn: relearnIds.has(question.id),
      })),
      answered_today: answers.today,
      due_total: due.length,
      today,
      slot,
      slot_ends_at: endsAt.toISOString(),
      next_slot_starts_at: endsAt.toISOString(),
      answered_in_slot: answers.slot,
      slot_max: SLOT_MAX,
      training_total: training.n,
    };
    return c.json({ review });
  } catch (err) {
    return errorResponse(c, err);
  }
});

/**
 * 復習を採点し、朝・夜の復習と特訓ではカードも更新する。 カードを進めるのは 1 学習日に
 * 1 回までで、 同じ日の 2 回目以降は解き直しとして記録する (`counted: false`、#424)。
 */
srsRoute.post("/api/srs/answer", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const body = (await c.req.json()) as {
      question_id?: unknown;
      selected_option_ids?: unknown;
      mode?: unknown;
    };
    const mode = body.mode === undefined ? "daily" : body.mode;
    if (mode !== "daily" && mode !== "training" && mode !== "retry" && mode !== "relearn") {
      throw new ApiError("invalid review mode", 400);
    }
    const questionId = typeof body.question_id === "string" ? body.question_id : "";
    if (!questionId) throw new ApiError("question_id is required", 400);
    const selected = new Set(
      Array.isArray(body.selected_option_ids)
        ? body.selected_option_ids.filter((v): v is string => typeof v === "string")
        : [],
    );

    // カード化された設問は、出題リスト外でも前倒し学習を許す (カードを進めるのは 1 日 1 回まで)。
    // 本と記事の問題の ID は `card:<カード ID>`。
    const reading = isReadingQuestionId(questionId);
    const ownCard = reading
      ? eq(reviewCards.id, questionId.slice(SRS_CARD_QUESTION_PREFIX.length))
      : eq(reviewCards.questionId, questionId);
    const [card] = await selectAccessibleCards(
      db,
      caller,
      {
        ...getTableColumns(reviewCards),
        ...sourceFields,
        explanation: quizQuestions.explanation,
        materialIds: quizQuestions.materialLessonIds,
      },
      ownCard,
    ).limit(1);
    if (!card) {
      const [owned] = await db
        .select({ id: reviewCards.id })
        .from(reviewCards)
        .where(and(eq(reviewCards.userId, caller.id), ownCard))
        .limit(1);
      if (!owned) throw new ApiError("review card not found", 404);
      throw new ApiError("not authorized for this question", 403);
    }

    const now = new Date();
    const { slot, studyDate, startsAt, endsAt } = reviewSlotOf(now);
    if (mode === "relearn" && slot !== "evening") {
      throw new ApiError("relearn is available only in the evening slot", 409);
    }

    let correct: Set<string>;
    let explanation: string | null;
    let availableMaterials: Awaited<ReturnType<typeof loadMaterials>> = [];
    if (reading) {
      // 選択肢の ID は 0 始まりの添え字。章・記事の JSON から問題を引いて採点する。
      const question = readingQuestionOf(card);
      if (!question) throw new ApiError("not authorized for this question", 403);
      correct = new Set(
        question.options.flatMap(({ correct: right }, index) => (right ? [String(index)] : [])),
      );
      explanation = question.explanation;
    } else {
      const materialIds = card.materialIds ?? [];
      const [correctRows, materials] = await Promise.all([
        db
          .select({ id: quizOptions.id })
          .from(quizOptions)
          .where(and(eq(quizOptions.questionId, questionId), eq(quizOptions.isCorrect, true))),
        loadMaterials(db, caller, materialIds),
      ]);
      correct = new Set(correctRows.map((r) => r.id));
      explanation = card.explanation;
      availableMaterials = materials;
    }
    const isCorrect = isExactSelection(correct, selected);

    let next: AnsweredCard = {
      counted: false,
      dueDate: card.dueDate,
      intervalDays: card.intervalDays,
      inTraining: card.trainingSince !== null,
      becameMastered: false,
    };
    if (mode === "daily" || mode === "training") {
      next = await answerCard(db, card, isCorrect, now, mode);
    } else {
      await recordReattempt(
        db,
        {
          userId: caller.id,
          cardId: card.id,
          questionId: card.questionId,
          correct: isCorrect,
          answeredAt: now,
          source: mode,
        },
        new Date(studyDateStartMs(studyDate)),
        startsAt,
        endsAt,
      );
    }

    const result: SrsAnswerResult = {
      question_id: questionId,
      correct: isCorrect,
      correct_option_ids: [...correct],
      explanation,
      due_date: next.dueDate,
      interval_days: next.intervalDays,
      materials: materialsInQuestionOrder(
        card.materialIds ?? [],
        new Map(availableMaterials.map((m) => [m.lesson_id, m])),
      ),
      source: sourceOf(card),
      in_training: next.inTraining,
      became_mastered: next.becameMastered,
      counted: next.counted,
    };
    return c.json({ result });
  } catch (err) {
    return errorResponse(c, err);
  }
});

async function recordReattempt(
  db: Db,
  log: typeof reviewLogs.$inferInsert & {
    answeredAt: Date;
    source: Extract<SrsAnswerMode, "retry" | "relearn">;
  },
  dayStart: Date,
  startsAt: Date,
  endsAt: Date,
) {
  if (log.source === "retry") {
    await db.insert(reviewLogs).values(log);
    return;
  }
  // 同時に届いた解き直しも、朝の誤答 1 問につき夜の回に 1 行だけ記録する。
  const inserted = await db
    .insert(reviewLogs)
    .select(sql`
    select ${crypto.randomUUID()}, ${LEGACY_TENANT_ID}, ${reviewCards.userId},
      ${reviewCards.id}, ${reviewCards.questionId}, ${Number(log.correct)},
      ${log.answeredAt.getTime()}, 'relearn'
    from ${reviewCards}
    where ${eq(reviewCards.id, log.cardId)}
      and ${exists(morningMistakes(db, dayStart, startsAt))}
      and ${notExists(eveningRelearnLogs(db, startsAt, endsAt))}
  `)
    .returning({ id: reviewLogs.id });
  if (inserted.length === 0) {
    throw new ApiError("no morning mistake awaiting relearn", 409);
  }
}
