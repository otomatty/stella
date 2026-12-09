import type { AuditAction } from "@stella/shared/admin/audit-actions";
import type {
  AdminArticleSummary,
  ArticleImportPreview,
  ArticleStatus,
} from "@stella/shared/articles/article-api";
import {
  ARTICLE_PACKAGE_LIMITS,
  type ArticlePackage,
  articlePackageWarnings,
  parseArticlePackageText,
  summarizeArticlePackage,
} from "@stella/shared/articles/article-package";
import { LEGACY_TENANT_ID } from "@stella/shared/legacy-tenant";
import { keptReadingQuestionIds } from "@stella/shared/reading/question";
import { and, desc, eq, exists, type SQL, sql } from "drizzle-orm";
import { type Context, Hono } from "hono";
import type { Db } from "../db/client.js";
import { articleProgress, articles, notifications, reviewCards } from "../db/schema.js";
import type { Env } from "../env.js";
import { clientIp, recordAudit } from "../lib/audit.js";
import {
  ApiError,
  type Caller,
  errorResponse,
  getCaller,
  requireAdmin,
  requireReturning,
} from "../lib/authz.js";
import { learnerOnly } from "../lib/learner-scope.js";
import { sha256Hex } from "../lib/lesson-revision.js";
import { notInIds } from "../lib/sql-in.js";

type AdminArticlesEnv = { Bindings: Env; Variables: { db: Db; caller: Caller } };
export const adminArticlesRoute = new Hono<AdminArticlesEnv>();

const ROOT = "/api/admin/articles";
const statusActions = {
  published: "article_publish",
  withdrawn: "article_withdraw",
  draft: "article_unpublish",
} satisfies Record<ArticleStatus, AuditAction>;

adminArticlesRoute.use(`${ROOT}/*`, async (c, next) => {
  c.header("Cache-Control", "no-store");
  const { caller, db } = await getCaller(c);
  requireAdmin(caller);
  c.set("db", db);
  c.set("caller", caller);
  await next();
});

adminArticlesRoute.onError((error, c) => {
  // DB の例外に含まれる未公開の記事の本文や正解はログに出さない。
  if (!(error instanceof ApiError)) {
    console.error("[admin-articles] 記事の操作に失敗しました");
    return c.json({ error: "内部エラーが発生しました" }, 500);
  }
  return errorResponse(c, error);
});

function auditArticle(
  c: Context<AdminArticlesEnv>,
  action: AuditAction,
  id: string,
  metadata?: Record<string, unknown>,
) {
  return recordAudit(c.var.db, c.var.caller, {
    action,
    targetType: "article",
    targetId: id,
    ip: clientIp(c),
    metadata,
  });
}

function articleSummaries(db: Db, filter?: SQL) {
  const learnerProgress = sql`${articleProgress.articleId} = ${articles.id}
    and ${learnerOnly(articleProgress.userId)}`;
  return db
    .select({
      id: articles.id,
      packageId: articles.packageId,
      title: articles.title,
      status: articles.status,
      tags: articles.tags,
      questionCount: sql<number>`json_array_length(${articles.questions})`,
      revision: articles.revision,
      publishedAt: articles.publishedAt,
      updatedAt: articles.updatedAt,
      opened: sql<number>`(select count(${articleProgress.openedAt}) from ${articleProgress}
        where ${learnerProgress})`,
      passed: sql<number>`(select count(${articleProgress.passedAt}) from ${articleProgress}
        where ${learnerProgress})`,
    })
    .from(articles)
    .where(filter)
    .orderBy(desc(articles.updatedAt), articles.id);
}

function summarize(row: Awaited<ReturnType<typeof articleSummaries>>[number]): AdminArticleSummary {
  const { publishedAt, updatedAt, opened, passed, ...article } = row;
  return {
    ...article,
    publishedAt: publishedAt?.toISOString() ?? null,
    updatedAt: updatedAt.toISOString(),
    learnerCount: { opened, passed },
  };
}

adminArticlesRoute.get(ROOT, async (c) => {
  const rows = await articleSummaries(c.var.db);
  return c.json(rows.map(summarize));
});

async function readImportText(request: Request): Promise<string | null> {
  const { maxBytes } = ARTICLE_PACKAGE_LIMITS;
  if (Number(request.headers.get("Content-Length")) > maxBytes) return null;
  if (!request.body) return "";
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  const chunks: string[] = [];
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel().catch(() => undefined);
        return null;
      }
      chunks.push(decoder.decode(value, { stream: true }));
    }
    chunks.push(decoder.decode());
    return chunks.join("");
  } finally {
    reader.releaseLock();
  }
}

async function previewImport(db: Db, pkg: ArticlePackage): Promise<ArticleImportPreview> {
  const [previous] = await db
    .select({
      body: articles.body,
      keyPoints: articles.keyPoints,
      questions: articles.questions,
      status: articles.status,
    })
    .from(articles)
    .where(eq(articles.packageId, pkg.id));
  const preview: ArticleImportPreview = {
    mode: previous ? "update" : "create",
    published: previous?.status === "published",
    ...summarizeArticlePackage(pkg),
    warnings: articlePackageWarnings(pkg),
  };
  if (previous) {
    const previousById = new Map(previous.questions.map((question) => [question.id, question]));
    let addedQuestions = 0;
    let changedQuestions = 0;
    for (const question of pkg.questions) {
      const old = previousById.get(question.id);
      if (!old) {
        addedQuestions++;
        continue;
      }
      previousById.delete(question.id);
      if (
        old.prompt !== question.prompt ||
        old.explanation !== question.explanation ||
        JSON.stringify(old.options) !== JSON.stringify(question.options)
      ) {
        changedQuestions++;
      }
    }
    preview.changes = {
      bodyChanged: previous.body !== pkg.body,
      keyPointsChanged: JSON.stringify(previous.keyPoints) !== JSON.stringify(pkg.keyPoints),
      addedQuestions,
      changedQuestions,
      removedQuestions: previousById.size,
    };
  }
  return preview;
}

adminArticlesRoute.post(`${ROOT}/import`, async (c) => {
  const { db, caller } = c.var;
  const text = await readImportText(c.req.raw);
  if (text === null) {
    return c.json(
      { error: `記事ファイルは ${ARTICLE_PACKAGE_LIMITS.maxBytes} バイトまでです` },
      413,
    );
  }
  const parsed = parseArticlePackageText(text);
  if (!parsed.ok) {
    return c.json({ error: "記事ファイルの形式を確認してください", errors: parsed.errors }, 400);
  }
  const pkg = parsed.value;
  if (c.req.query("dryRun") === "1") return c.json(await previewImport(db, pkg));

  const { keyPoints, body, questions, title, summary, tags } = pkg;
  const contentHash = await sha256Hex(JSON.stringify({ keyPoints, body, questions }));
  const content = { title, summary, tags, keyPoints, body, questions, contentHash };
  const now = new Date();
  const [previous] = await db
    .select({ id: articles.id, questions: articles.questions, revision: articles.revision })
    .from(articles)
    .where(eq(articles.packageId, pkg.id));
  const saveArticle = db
    .insert(articles)
    .values({ ...content, packageId: pkg.id, createdBy: caller.id, createdAt: now, updatedAt: now })
    .onConflictDoUpdate({
      target: articles.packageId,
      set: { ...content, revision: sql`${articles.revision} + 1`, updatedAt: now },
      // 差分を読んだ版が今も現行のときだけ上書きする。新規 (読んだときは行が無い) なのに
      // 先に別の取り込みが作っていた場合も上書きしない (戻りが空になり 409)。
      // 削除して同じ packageId で作り直された別の記事 (id が違う) も上書きしない。
      setWhere: previous
        ? and(eq(articles.id, previous.id), eq(articles.revision, previous.revision))
        : sql`0`,
    })
    .returning({ id: articles.id, revision: articles.revision });
  // 問題文・選択肢・正解が変わった問題と、消えた問題の復習カードは、記事の更新と同じ batch で
  // 消す (ログは CASCADE)。解説だけの変更はカードを保つ。差分を取った版 (revision) が今も
  // 現行のときだけ、upsert より前に消す (同時の取り込みが古い差分で新しい版のカードを消さない)。
  const [, saved] = await db.batch([
    db.delete(reviewCards).where(
      and(
        eq(
          reviewCards.articleId,
          db.select({ id: articles.id }).from(articles).where(eq(articles.packageId, pkg.id)),
        ),
        notInIds(
          reviewCards.questionKey,
          keptReadingQuestionIds(previous?.questions ?? [], questions),
        ),
        exists(
          db
            .select({ one: sql`1` })
            .from(articles)
            .where(
              and(
                eq(articles.packageId, pkg.id),
                eq(articles.id, previous?.id ?? ""),
                eq(articles.revision, previous?.revision ?? 0),
              ),
            ),
        ),
      ),
    ),
    saveArticle,
  ]);
  // 読んだあとに別の取り込みが入った (upsert が効かなかった) ときは何も書かれていない。
  if (saved.length === 0) {
    throw new ApiError("同時に更新されました。もう一度取り込んでください", 409);
  }
  const { id, revision } = requireReturning(saved, "記事の取り込み");
  const mode = revision === 1 ? "create" : "update";
  await auditArticle(c, "article_import", id, { mode, revision });
  return c.json({ id, mode }, mode === "create" ? 201 : 200);
});

adminArticlesRoute.patch(`${ROOT}/:id`, async (c) => {
  const status = (await c.req.json<{ status?: unknown } | null>().catch(() => null))?.status;
  if (status !== "published" && status !== "withdrawn" && status !== "draft") {
    throw new ApiError("記事の状態を確認してください", 400);
  }
  const { db } = c.var;
  const id = c.req.param("id");
  const scope = eq(articles.id, id);
  const now = new Date();
  // 初めて公開するとき (更新前の published_at が NULL) だけ、有効な受講者全員へ 1 人 1 通送る。
  // 1 文の INSERT ... SELECT にしてバインド数を人数に比例させず、状態の UPDATE より前に置く。
  // 通知 ID は記事と宛先から決まるので、競合しても重複しない。
  const announce = db
    .insert(notifications)
    .select(sql`
      select 'article-published:' || a.id || ':' || p.id, p.id, ${LEGACY_TENANT_ID},
        'article_published', '新しい記事が公開されました', a.title,
        json_object('article_id', a.id, 'title', a.title), 0, ${now.getTime()}
      from ${articles} a, profiles p
      where a.id = ${id} and a.published_at is null and ${Number(status === "published")} = 1
        and p.role = 'student' and p.disabled = 0
    `)
    .onConflictDoNothing({ target: notifications.id });
  const [, , [row]] = await db.batch([
    announce,
    db
      .update(articles)
      .set({
        status,
        updatedAt: now,
        publishedAt:
          status === "published"
            ? sql`coalesce(${articles.publishedAt}, ${now.getTime()})`
            : undefined,
      })
      .where(scope),
    articleSummaries(db, scope),
  ]);
  if (!row) throw new ApiError("記事が見つかりません", 404);
  await auditArticle(c, statusActions[status], id);
  return c.json(summarize(row));
});

adminArticlesRoute.delete(`${ROOT}/:id`, async (c) => {
  const id = c.req.param("id");
  const [deleted] = await c.var.db
    .delete(articles)
    .where(eq(articles.id, id))
    .returning({ id: articles.id });
  if (!deleted) throw new ApiError("記事が見つかりません", 404);
  await auditArticle(c, "article_delete", id);
  return c.body(null, 204);
});
