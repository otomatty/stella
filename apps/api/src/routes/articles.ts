import type {
  ArticleProgress,
  ArticleQuizResult,
  ArticleSummary,
  ArticleUnreadCount,
  ArticleView,
} from "@stella/shared/articles/article-api";
import {
  gradeReadingAnswers,
  READING_PASS_SCORE,
  readingScore,
} from "@stella/shared/reading/grading";
import { and, desc, eq, isNull, sql } from "drizzle-orm";
import { Hono } from "hono";
import type { Db } from "../db/client.js";
import { articleProgress, articleQuizAttempts, articles } from "../db/schema.js";
import type { Env } from "../env.js";
import { newArticleFor, readablePublishedArticle } from "../lib/article-access.js";
import { ApiError, errorResponse, getCaller } from "../lib/authz.js";
import { buildFirstPassStudyActivity } from "../lib/study-activity.js";
import { buildReadingCardStatements, loadReadingCards } from "../lib/srs-cards.js";

export const articlesRoute = new Hono<{
  Bindings: Env;
  Variables: { db: Db; userId: string };
}>();

const ROOT = "/api/articles";

function articleNotFound() {
  return new ApiError("記事が見つかりません", 404);
}

function articleUpdated() {
  return new ApiError("記事が更新されました。開き直してください", 409);
}

articlesRoute.use(`${ROOT}/*`, async (c, next) => {
  c.header("Cache-Control", "no-store");
  const { caller, db } = await getCaller(c);
  c.set("db", db);
  c.set("userId", caller.id);
  await next();
});

articlesRoute.onError((error, c) => {
  // DB の例外に含まれる利用者の回答はログに出さない。
  if (!(error instanceof ApiError)) {
    console.error("[articles] 記事の操作に失敗しました");
    return c.json({ error: "内部エラーが発生しました" }, 500);
  }
  return errorResponse(c, error);
});

const heading = {
  id: articles.id,
  title: articles.title,
  summary: articles.summary,
  tags: articles.tags,
  // 公開への切り替えと同時に公開日時が入る。
  publishedAt: sql`${articles.publishedAt}`.mapWith((ms: number) => new Date(ms).toISOString()),
};
const progressColumns = {
  openedAt: articleProgress.openedAt,
  passedAt: articleProgress.passedAt,
  bestScore: articleProgress.bestScore,
};

function progressOf({
  openedAt,
  passedAt,
  bestScore,
}: {
  openedAt: Date | null;
  passedAt: Date | null;
  bestScore: number | null;
}): ArticleProgress {
  return { status: passedAt ? "passed" : openedAt ? "opened" : "new", bestScore };
}

function progressFor(userId: string) {
  return and(eq(articleProgress.articleId, articles.id), eq(articleProgress.userId, userId));
}

articlesRoute.get(ROOT, async (c) => {
  const { db, userId } = c.var;
  const now = new Date();
  const rows = await db
    .select({
      ...heading,
      ...progressColumns,
      isNew: sql`${newArticleFor(userId, now)}`.mapWith(Boolean),
    })
    .from(articles)
    .leftJoin(articleProgress, progressFor(userId))
    .where(readablePublishedArticle(userId))
    .orderBy(desc(articles.publishedAt), articles.id);
  const result: ArticleSummary[] = rows.map(({ openedAt, passedAt, bestScore, ...article }) => ({
    ...article,
    progress: progressOf({ openedAt, passedAt, bestScore }),
  }));
  return c.json(result);
});

// `:id` より先に登録する。後だと unread-count が記事 ID として読まれる。
articlesRoute.get(`${ROOT}/unread-count`, async (c) => {
  const { db, userId } = c.var;
  const [row] = await db
    .select({ count: sql<number>`count(*)`.mapWith(Number) })
    .from(articles)
    .where(and(readablePublishedArticle(userId), newArticleFor(userId, new Date())));
  const result: ArticleUnreadCount = { count: row?.count ?? 0 };
  return c.json(result);
});

articlesRoute.get(`${ROOT}/:id`, async (c) => {
  const { db, userId } = c.var;
  const scope = and(readablePublishedArticle(userId), eq(articles.id, c.req.param("id")));
  const now = Date.now();
  const [, [row]] = await db.batch([
    db
      .insert(articleProgress)
      .select(sql`
        select ${articles.id}, ${userId}, ${now}, null, null from ${articles} where ${scope}
      `)
      .onConflictDoUpdate({
        target: [articleProgress.articleId, articleProgress.userId],
        set: { openedAt: sql`excluded.opened_at` },
        setWhere: isNull(articleProgress.openedAt),
      }),
    db
      .select({
        ...heading,
        ...progressColumns,
        body: articles.body,
        keyPoints: articles.keyPoints,
        updatedAt: articles.updatedAt,
        contentHash: articles.contentHash,
        questions: articles.questions,
      })
      .from(articles)
      .leftJoin(articleProgress, progressFor(userId))
      .where(scope),
  ]);
  if (!row) throw articleNotFound();
  const { questions, updatedAt, openedAt, passedAt, bestScore, ...article } = row;
  const result: ArticleView = {
    ...article,
    updatedAt: updatedAt.toISOString(),
    questions: questions.map(({ id, kind, prompt, options }) => ({
      id,
      kind,
      prompt,
      options: options.map(({ label }) => ({ label })),
    })),
    progress: progressOf({ openedAt, passedAt, bestScore }),
  };
  return c.json(result);
});

articlesRoute.post(`${ROOT}/:id/quiz`, async (c) => {
  const { db, userId } = c.var;
  const scope = and(readablePublishedArticle(userId), eq(articles.id, c.req.param("id")));
  const [article] = await db
    .select({ questions: articles.questions, contentHash: articles.contentHash })
    .from(articles)
    .where(scope);
  if (!article) throw articleNotFound();

  const body = await c.req.json<{ contentHash?: unknown } | null>().catch(() => null);
  const contentHash = body?.contentHash;
  if (typeof contentHash !== "string") {
    throw new ApiError("クイズの回答を確認してください", 400);
  }
  if (contentHash !== article.contentHash) throw articleUpdated();

  const grade = gradeReadingAnswers(body, article.questions);
  if (!grade.ok) throw new ApiError(grade.error, 400);
  const { score, passed } = readingScore(grade.value);
  const attemptId = crypto.randomUUID();
  const now = Date.now();
  const answers = grade.value.map(({ questionId, selected, correct }) => ({
    questionId,
    selected,
    correct,
  }));
  const articleId = c.req.param("id");
  const outcomes = grade.value.map(({ questionId, correct }) => ({
    questionKey: questionId,
    correct,
  }));
  const existingCards = await loadReadingCards(
    db,
    userId,
    { kind: "article", articleId },
    outcomes.map((o) => o.questionKey),
  );
  // 受験を記録できたときだけ進捗を更新し、初回合格も同じ batch 内で決める。
  const [[previous], recorded] = await db.batch([
    db
      .select({ passedAt: articleProgress.passedAt })
      .from(articles)
      .leftJoin(articleProgress, progressFor(userId))
      .where(scope),
    db
      .insert(articleQuizAttempts)
      .select(sql`
        select ${attemptId}, ${articles.id}, ${userId}, ${score}, ${Number(passed)},
          ${JSON.stringify(answers)}, ${now}
        from ${articles} where ${scope} and ${eq(articles.contentHash, contentHash)}
      `)
      .returning({ id: articleQuizAttempts.id }),
    // 記事に初めて合格した受験なら、日別・時間帯別の学習ログに 1 件足す (進捗の upsert より前)。
    ...buildFirstPassStudyActivity(
      db,
      userId,
      sql`exists (
        select 1 from ${articleQuizAttempts} a
        where a.id = ${attemptId} and a.passed = 1
          and not exists (
            select 1 from ${articleProgress} p
            where p.article_id = a.article_id and p.user_id = a.user_id and p.passed_at is not null
          )
      )`,
      now,
    ),
    db
      .insert(articleProgress)
      .select(sql`
        select article_id, user_id, submitted_at, case when passed then submitted_at end, score
        from ${articleQuizAttempts} where ${eq(articleQuizAttempts.id, attemptId)}
      `)
      .onConflictDoUpdate({
        target: [articleProgress.articleId, articleProgress.userId],
        set: {
          openedAt: sql`coalesce(${articleProgress.openedAt}, excluded.opened_at)`,
          passedAt: sql`coalesce(${articleProgress.passedAt}, excluded.passed_at)`,
          bestScore: sql`max(coalesce(${articleProgress.bestScore}, 0), excluded.best_score)`,
        },
      }),
    // 復習カードへの反映は受験と同じ batch に入れる (受験が入らなければカードも書かない)。
    ...buildReadingCardStatements(
      db,
      userId,
      { kind: "article", articleId },
      contentHash,
      attemptId,
      outcomes,
      existingCards,
      new Date(now),
    ),
  ]);
  if (!previous) throw articleNotFound();
  if (!recorded.length) throw articleUpdated();
  const result: ArticleQuizResult = {
    score,
    passed,
    passScore: READING_PASS_SCORE,
    results: grade.value.map(({ selected: _selected, ...entry }) => entry),
    passedNow: passed && previous.passedAt === null,
  };
  return c.json(result);
});
