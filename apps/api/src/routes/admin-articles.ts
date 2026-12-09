import type { AuditAction } from "@stella/shared/admin/audit-actions";
import type { AdminArticleSummary, ArticleStatus } from "@stella/shared/articles/article-api";
import { desc, eq, type SQL, sql } from "drizzle-orm";
import { type Context, Hono } from "hono";
import type { Db } from "../db/client.js";
import { articleProgress, articles } from "../db/schema.js";
import type { Env } from "../env.js";
import { clientIp, recordAudit } from "../lib/audit.js";
import { ApiError, type Caller, errorResponse, getCaller, requireAdmin } from "../lib/authz.js";
import { learnerOnly } from "../lib/learner-scope.js";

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

adminArticlesRoute.patch(`${ROOT}/:id`, async (c) => {
  const status = (await c.req.json<{ status?: unknown } | null>().catch(() => null))?.status;
  if (status !== "published" && status !== "withdrawn" && status !== "draft") {
    throw new ApiError("記事の状態を確認してください", 400);
  }
  const { db } = c.var;
  const id = c.req.param("id");
  const scope = eq(articles.id, id);
  const now = new Date();
  const [, [row]] = await db.batch([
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
