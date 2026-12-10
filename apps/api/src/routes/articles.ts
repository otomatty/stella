import {
  ARTICLE_AUTHOR_LIMITS,
  ARTICLE_REPORT_REASON_MAX,
  type ArticleAudience,
  type ArticleAudienceGroup,
  type ArticleEditView,
  type ArticleProgress,
  type ArticleQuizResult,
  type ArticleSaveResult,
  type ArticleStatus,
  type ArticleSummary,
  type ArticleUnreadCount,
  type ArticleView,
  type AuthorArticleSummary,
} from "@stella/shared/articles/article-api";
import { parseArticleContent } from "@stella/shared/articles/article-package";
import {
  gradeReadingAnswers,
  READING_PASS_SCORE,
  readingScore,
} from "@stella/shared/reading/grading";
import { and, desc, eq, isNull, sql } from "drizzle-orm";
import type { BatchItem } from "drizzle-orm/batch";
import { Hono } from "hono";
import type { Db } from "../db/client.js";
import {
  articleGroups,
  articleProgress,
  articleQuizAttempts,
  articleReports,
  articles,
  groupMembers,
  groups,
  profiles,
} from "../db/schema.js";
import type { Env } from "../env.js";
import { newArticleFor, readableOrOwn, readablePublishedArticle } from "../lib/article-access.js";
import { deleteStaleArticleCards } from "../lib/article-cards.js";
import { ApiError, errorResponse, getCaller } from "../lib/authz.js";
import { sha256Hex } from "../lib/lesson-revision.js";
import { inIds } from "../lib/sql-in.js";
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
      authorName: profiles.displayName,
    })
    .from(articles)
    .leftJoin(articleProgress, progressFor(userId))
    .leftJoin(profiles, eq(profiles.id, articles.authorId))
    .where(readablePublishedArticle(userId))
    .orderBy(desc(articles.publishedAt), articles.id);
  const result: ArticleSummary[] = rows.map(({ openedAt, passedAt, bestScore, ...article }) => ({
    ...article,
    authorName: article.authorName ?? null,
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

// ---- 作者の API (docs/articles.md 4・5 節)。`:id` より先に登録する。 ----

const JST_OFFSET_MS = 9 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_AUDIENCE_GROUPS = 50;

/** 日本時間の今日の 0 時 (ミリ秒)。 */
function jstDayStart(now: number): number {
  return Math.floor((now + JST_OFFSET_MS) / DAY_MS) * DAY_MS - JST_OFFSET_MS;
}

function withdrawnByAdmin(row: {
  withdrawnBy: string | null;
  withdrawReason: string | null;
  authorId: string | null;
}): boolean {
  // 取り下げた管理者のアカウントが消えて withdrawnBy が null になっても、理由が残る限り管理者の取り下げ。
  return row.withdrawReason !== null && row.withdrawnBy !== row.authorId;
}

async function readJsonBody(c: {
  req: { json: <T>() => Promise<T> };
}): Promise<Record<string, unknown>> {
  const body = await c.req.json<unknown>().catch(() => null);
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    throw new ApiError("リクエストを確認してください", 400);
  }
  return body as Record<string, unknown>;
}

function readAudience(value: unknown): ArticleAudience | undefined {
  if (value === undefined) return undefined;
  if (value === "app" || value === "groups") return value;
  throw new ApiError("公開範囲を確認してください", 400);
}

function readGroupIds(value: unknown): string[] | undefined {
  if (value === undefined) return undefined;
  if (
    !Array.isArray(value) ||
    value.length > MAX_AUDIENCE_GROUPS ||
    value.some((id) => typeof id !== "string" || id === "")
  ) {
    throw new ApiError("グループを確認してください", 400);
  }
  return [...new Set(value as string[])];
}

function contentErrors(errors: string[]): never {
  throw new ApiError(`記事の内容を確認してください: ${errors.join(" / ")}`, 400);
}

async function groupIdsOf(db: Db, articleIds: readonly string[]): Promise<Map<string, string[]>> {
  const byArticle = new Map<string, string[]>();
  if (articleIds.length === 0) return byArticle;
  const rows = await db
    .select({ articleId: articleGroups.articleId, groupId: articleGroups.groupId })
    .from(articleGroups)
    .where(inIds(articleGroups.articleId, articleIds))
    .orderBy(articleGroups.groupId);
  for (const { articleId, groupId } of rows) {
    byArticle.set(articleId, [...(byArticle.get(articleId) ?? []), groupId]);
  }
  return byArticle;
}

/** 本人がメンバーで、記事を許可しているグループ (id の絞り込みは任意)。 */
async function authorGroups(db: Db, userId: string, ids?: readonly string[]) {
  return db
    .select({ id: groups.id, name: groups.name, hidden: groupMembers.hidden })
    .from(groupMembers)
    .innerJoin(groups, eq(groups.id, groupMembers.groupId))
    .where(
      and(
        eq(groupMembers.profileId, userId),
        eq(groups.allowArticles, true),
        ids ? inIds(groups.id, ids) : undefined,
      ),
    )
    .orderBy(groups.name, groups.id);
}

articlesRoute.get(`${ROOT}/mine`, async (c) => {
  const { db, userId } = c.var;
  const rows = await db
    .select({
      id: articles.id,
      title: articles.title,
      status: articles.status,
      audience: articles.audience,
      publishedAt: articles.publishedAt,
      updatedAt: articles.updatedAt,
      revision: articles.revision,
      withdrawnBy: articles.withdrawnBy,
      authorId: articles.authorId,
      withdrawReason: articles.withdrawReason,
    })
    .from(articles)
    .where(eq(articles.authorId, userId))
    .orderBy(desc(articles.updatedAt), articles.id);
  const byArticle = await groupIdsOf(
    db,
    rows.map((row) => row.id),
  );
  const result: AuthorArticleSummary[] = rows.map((row) => ({
    id: row.id,
    title: row.title,
    status: row.status,
    audience: row.audience,
    groupIds: byArticle.get(row.id) ?? [],
    publishedAt: row.publishedAt?.toISOString() ?? null,
    updatedAt: row.updatedAt.toISOString(),
    revision: row.revision,
    withdrawnByAdmin: withdrawnByAdmin(row),
    withdrawReason: row.withdrawReason,
  }));
  return c.json(result);
});

articlesRoute.get(`${ROOT}/audience-groups`, async (c) => {
  const { db, userId } = c.var;
  const result: ArticleAudienceGroup[] = await authorGroups(db, userId);
  return c.json(result);
});

/** 新しく足すグループは、本人がメンバーで記事を許可したものだけ。 */
async function requireAddableGroups(db: Db, userId: string, ids: readonly string[]) {
  if (ids.length === 0) return;
  const allowed = new Set((await authorGroups(db, userId, ids)).map((group) => group.id));
  if (ids.some((id) => !allowed.has(id))) {
    throw new ApiError("選べないグループが含まれています", 400);
  }
}

articlesRoute.post(ROOT, async (c) => {
  const { db, userId } = c.var;
  const body = await readJsonBody(c);
  const parsed = parseArticleContent(body.content, "draft");
  if (!parsed.ok) contentErrors(parsed.errors);
  const audience = readAudience(body.audience) ?? "app";
  const groupIds = audience === "groups" ? (readGroupIds(body.groupIds) ?? []) : [];
  await requireAddableGroups(db, userId, groupIds);

  const content = parsed.value;
  const id = crypto.randomUUID();
  const now = new Date();
  const contentHash = await hashContent(content);
  // 件数の確認と INSERT を 1 文にして、同時の作成でも上限を超えさせない。
  // 列の並びは schema の定義順 (drizzle が列名つきで出す)。
  const ms = now.getTime();
  const insertArticle = db.insert(articles).select(sql`
    select ${id}, ${crypto.randomUUID()}, ${content.title}, ${content.summary},
      ${JSON.stringify(content.keyPoints)}, ${content.body}, ${JSON.stringify(content.tags)},
      ${JSON.stringify(content.questions)}, ${contentHash}, 'draft', null, 1, ${userId}, ${ms}, ${ms},
      ${userId}, ${audience}, null, null, null
    where (
      select count(*) from ${articles}
      where ${articles.authorId} = ${userId} and ${articles.status} in ('draft', 'withdrawn')
    ) < ${ARTICLE_AUTHOR_LIMITS.maxUnpublished}
  `);
  const writes: [BatchItem<"sqlite">, ...BatchItem<"sqlite">[]] = [insertArticle];
  if (groupIds.length) {
    writes.push(
      db.insert(articleGroups).select(sql`
        select ${id}, value from json_each(${JSON.stringify(groupIds)})
        where exists (select 1 from ${articles} where ${articles.id} = ${id})
      `),
    );
  }
  await db.batch(writes);
  const [created] = await db.select({ id: articles.id }).from(articles).where(eq(articles.id, id));
  if (!created) {
    throw new ApiError(`下書きは ${ARTICLE_AUTHOR_LIMITS.maxUnpublished} 本までです`, 429);
  }
  return c.json({ id, revision: 1 }, 201);
});

function hashContent(content: { keyPoints: unknown; body: string; questions: unknown }) {
  const { keyPoints, body, questions } = content;
  return sha256Hex(JSON.stringify({ keyPoints, body, questions }));
}

articlesRoute.get(`${ROOT}/:id/edit`, async (c) => {
  const { db, userId } = c.var;
  const id = c.req.param("id");
  const [row] = await db
    .select({
      id: articles.id,
      title: articles.title,
      summary: articles.summary,
      keyPoints: articles.keyPoints,
      body: articles.body,
      tags: articles.tags,
      questions: articles.questions,
      status: articles.status,
      audience: articles.audience,
      revision: articles.revision,
      withdrawnBy: articles.withdrawnBy,
      authorId: articles.authorId,
      withdrawReason: articles.withdrawReason,
    })
    .from(articles)
    .where(and(eq(articles.id, id), eq(articles.authorId, userId)));
  if (!row) throw articleNotFound();
  const { withdrawnBy, authorId, ...rest } = row;
  const result: ArticleEditView = {
    ...rest,
    groupIds: (await groupIdsOf(db, [id])).get(id) ?? [],
    withdrawnByAdmin: withdrawnByAdmin({
      withdrawnBy,
      withdrawReason: row.withdrawReason,
      authorId,
    }),
  };
  return c.json(result);
});

articlesRoute.patch(`${ROOT}/:id`, async (c) => {
  const { db, userId } = c.var;
  const id = c.req.param("id");
  const body = await readJsonBody(c);
  if (!Number.isInteger(body.revision)) throw new ApiError("版を確認してください", 400);
  const revision = body.revision as number;
  const requestedAudience = readAudience(body.audience);
  const requestedGroupIds = readGroupIds(body.groupIds);
  const requestedStatus = body.status;
  if (
    requestedStatus !== undefined &&
    requestedStatus !== "draft" &&
    requestedStatus !== "published" &&
    requestedStatus !== "withdrawn"
  ) {
    throw new ApiError("記事の状態を確認してください", 400);
  }
  if (body.ownWords !== undefined && typeof body.ownWords !== "boolean") {
    throw new ApiError("リクエストを確認してください", 400);
  }

  const [current] = await db
    .select({
      title: articles.title,
      summary: articles.summary,
      keyPoints: articles.keyPoints,
      body: articles.body,
      tags: articles.tags,
      questions: articles.questions,
      revision: articles.revision,
      status: articles.status,
      audience: articles.audience,
      publishedAt: articles.publishedAt,
      withdrawnBy: articles.withdrawnBy,
      withdrawReason: articles.withdrawReason,
      authorId: articles.authorId,
    })
    .from(articles)
    .where(and(eq(articles.id, id), eq(articles.authorId, userId)));
  if (!current) throw articleNotFound();
  if (current.revision !== revision) throw staleRevision();

  const from: ArticleStatus = current.status;
  const to: ArticleStatus = (requestedStatus as ArticleStatus | undefined) ?? from;
  if (to !== from) {
    const allowed =
      (from === "draft" && to === "published") ||
      (from === "published" && to === "withdrawn") ||
      (from === "withdrawn" && to === "published");
    if (!allowed) throw new ApiError("その状態には変えられません", 400);
    if (from === "withdrawn" && withdrawnByAdmin(current)) {
      throw new ApiError("管理者が取り下げた記事は公開できません", 403);
    }
    if (to === "published" && body.ownWords !== true) {
      throw new ApiError("本文を自分の言葉で書いたことを確認してください", 400);
    }
  }

  const publishing = to === "published";
  const stored = {
    title: current.title,
    summary: current.summary,
    keyPoints: current.keyPoints,
    body: current.body,
    tags: current.tags,
    questions: current.questions,
  };
  const checked = parseArticleContent(
    body.content !== undefined ? body.content : stored,
    publishing ? "publish" : "draft",
  );
  if (!checked.ok) contentErrors(checked.errors);
  const content = checked.value;
  const contentGiven = body.content !== undefined;
  const contentChanged = contentGiven && JSON.stringify(content) !== JSON.stringify(stored);

  const audience = requestedAudience ?? current.audience;
  const existingGroupIds = (await groupIdsOf(db, [id])).get(id) ?? [];
  const groupIds = audience === "app" ? [] : (requestedGroupIds ?? existingGroupIds);
  const addedGroupIds = groupIds.filter((groupId) => !existingGroupIds.includes(groupId));
  await requireAddableGroups(db, userId, addedGroupIds);
  if (publishing && audience === "groups" && groupIds.length === 0) {
    throw new ApiError("公開するグループを 1 つ以上選んでください", 400);
  }
  const groupsChanged =
    audience !== current.audience ||
    groupIds.length !== existingGroupIds.length ||
    groupIds.some((groupId) => !existingGroupIds.includes(groupId));

  const now = Date.now();
  const firstPublish = to === "published" && current.publishedAt === null;
  const dayStart = jstDayStart(now);
  const dailyCount = sql`(
    select count(*) from ${articles} p
    where p.author_id = ${userId} and p.published_at >= ${dayStart}
  )`;
  if (firstPublish) {
    const [counted] = await db.select({ n: dailyCount.mapWith(Number) }).from(sql`(select 1)`);
    if ((counted?.n ?? 0) >= ARTICLE_AUTHOR_LIMITS.maxPublishPerDay) throw publishLimit();
  }
  // 読んでから書くあいだの別の更新で、版・状態・1 日の上限が変わっていたら何も書かない。
  const guard = and(
    eq(articles.id, id),
    eq(articles.authorId, userId),
    eq(articles.revision, revision),
    eq(articles.status, from),
    firstPublish ? sql`${dailyCount} < ${ARTICLE_AUTHOR_LIMITS.maxPublishPerDay}` : undefined,
  );
  const guarded = sql`exists (select 1 from ${articles} where ${guard})`;

  const writes: BatchItem<"sqlite">[] = [];
  if (contentChanged) {
    // 版・状態が変わっていれば (guard が偽なら) 消さない。
    writes.push(
      deleteStaleArticleCards(
        db,
        and(eq(articles.id, id), guarded) ?? eq(articles.id, id),
        { id, revision, questions: current.questions },
        content.questions,
      ),
    );
  }
  if (groupsChanged) {
    writes.push(db.delete(articleGroups).where(and(eq(articleGroups.articleId, id), guarded)));
    if (groupIds.length) {
      writes.push(
        db.insert(articleGroups).select(sql`
          select ${id}, value from json_each(${JSON.stringify(groupIds)}) where ${guarded}
        `),
      );
    }
  }
  const update = db
    .update(articles)
    .set({
      ...(contentGiven ? { ...content, contentHash: await hashContent(content) } : {}),
      ...(contentChanged || groupsChanged ? { revision: sql`${articles.revision} + 1` } : {}),
      status: to,
      audience,
      updatedAt: new Date(now),
      ...(to !== from && to === "published"
        ? {
            publishedAt: sql`coalesce(${articles.publishedAt}, ${now})`,
            ownWordsConfirmedAt: new Date(now),
          }
        : {}),
      ...(to !== from ? { withdrawnBy: null, withdrawReason: null } : {}),
    })
    .where(guard)
    .returning({ id: articles.id, revision: articles.revision, status: articles.status });
  const all: BatchItem<"sqlite">[] = [...writes, update];
  const results = await db.batch(all as [BatchItem<"sqlite">, ...BatchItem<"sqlite">[]]);
  const saved = (results[results.length - 1] as ArticleSaveResult[])[0];
  if (!saved) {
    const [latest] = await db
      .select({ revision: articles.revision, status: articles.status })
      .from(articles)
      .where(and(eq(articles.id, id), eq(articles.authorId, userId)));
    if (!latest) throw articleNotFound();
    if (firstPublish && latest.revision === revision && latest.status === from) {
      throw publishLimit();
    }
    throw staleRevision();
  }
  return c.json(saved);
});

articlesRoute.delete(`${ROOT}/:id`, async (c) => {
  const { db, userId } = c.var;
  const [deleted] = await db
    .delete(articles)
    .where(and(eq(articles.id, c.req.param("id")), eq(articles.authorId, userId)))
    .returning({ id: articles.id });
  if (!deleted) throw articleNotFound();
  return c.body(null, 204);
});

function staleRevision() {
  return new ApiError("ほかの画面で更新されました。読み込み直してください", 409);
}

function publishLimit() {
  return new ApiError(
    `記事の公開は 1 日 ${ARTICLE_AUTHOR_LIMITS.maxPublishPerDay} 本までです`,
    429,
  );
}

articlesRoute.get(`${ROOT}/:id`, async (c) => {
  const { db, userId } = c.var;
  const scope = and(readableOrOwn(userId), eq(articles.id, c.req.param("id")));
  const now = Date.now();
  const [, [row]] = await db.batch([
    // 作者の閲覧は進み具合を記録しない。
    db
      .insert(articleProgress)
      .select(sql`
        select ${articles.id}, ${userId}, ${now}, null, null from ${articles}
        where ${scope} and (${articles.authorId} is null or ${articles.authorId} <> ${userId})
      `)
      .onConflictDoUpdate({
        target: [articleProgress.articleId, articleProgress.userId],
        set: { openedAt: sql`excluded.opened_at` },
        setWhere: isNull(articleProgress.openedAt),
      }),
    db
      .select({
        ...heading,
        publishedAt: sql`${articles.publishedAt}`.mapWith((ms: number | null) =>
          ms === null ? null : new Date(ms).toISOString(),
        ),
        status: articles.status,
        authorName: profiles.displayName,
        ...progressColumns,
        body: articles.body,
        keyPoints: articles.keyPoints,
        updatedAt: articles.updatedAt,
        contentHash: articles.contentHash,
        questions: articles.questions,
        isAuthor: sql`${articles.authorId} = ${userId}`.mapWith(Boolean),
        reported: sql`exists (
          select 1 from ${articleReports}
          where ${articleReports.articleId} = ${articles.id}
            and ${articleReports.reporterId} = ${userId}
        )`.mapWith(Boolean),
      })
      .from(articles)
      .leftJoin(articleProgress, progressFor(userId))
      .leftJoin(profiles, eq(profiles.id, articles.authorId))
      .where(scope),
  ]);
  if (!row) throw articleNotFound();
  const { questions, updatedAt, openedAt, passedAt, bestScore, ...article } = row;
  const result: ArticleView = {
    ...article,
    authorName: article.authorName ?? null,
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
  const scope = and(readableOrOwn(userId), eq(articles.id, c.req.param("id")));
  const [article] = await db
    .select({
      questions: articles.questions,
      contentHash: articles.contentHash,
      authorId: articles.authorId,
    })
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
  if (article.authorId === userId) {
    // 作者の「試しに解く」は採点だけ返し、受験・進み具合・学習ログ・復習カードを書かない。
    const trial: ArticleQuizResult = {
      score,
      passed,
      passScore: READING_PASS_SCORE,
      results: grade.value.map(({ selected: _selected, ...entry }) => entry),
      passedNow: false,
    };
    return c.json(trial);
  }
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

// 読者の報告 (docs/articles.md 5.1 節)。読める公開中の記事を、作者以外が 1 人 1 回だけ報告できる。
articlesRoute.post(`${ROOT}/:id/report`, async (c) => {
  const { db, userId } = c.var;
  const reasonValue = (await readJsonBody(c)).reason;
  const reason = typeof reasonValue === "string" ? reasonValue.trim() : "";
  if (reason.length < 1 || [...reason].length > ARTICLE_REPORT_REASON_MAX) {
    throw new ApiError(`理由は 1〜${ARTICLE_REPORT_REASON_MAX} 文字で入力してください`, 400);
  }
  const scope = and(
    readablePublishedArticle(userId),
    eq(articles.id, c.req.param("id")),
    sql`(${articles.authorId} is null or ${articles.authorId} <> ${userId})`,
  );
  const [target] = await db.select({ id: articles.id }).from(articles).where(scope);
  if (!target) throw articleNotFound();
  // 解決済みの報告があっても、同じ人の 2 回目は主キーで断る。
  const inserted = await db
    .insert(articleReports)
    .select(sql`
      select ${articles.id}, ${userId}, ${reason}, null, ${Date.now()} from ${articles} where ${scope}
    `)
    .onConflictDoNothing()
    .returning({ articleId: articleReports.articleId });
  if (!inserted.length) throw new ApiError("この記事はすでに報告しています", 409);
  return c.json({ ok: true }, 201);
});
