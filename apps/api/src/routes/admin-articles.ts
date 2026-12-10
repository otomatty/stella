import type { AuditAction } from "@stella/shared/admin/audit-actions";
import type {
  AdminArticleDetail,
  AdminArticleReportCount,
  AdminArticleSummary,
  ArticleReport,
} from "@stella/shared/articles/article-api";
import { ARTICLE_REPORT_REASON_MAX } from "@stella/shared/articles/article-api";
import { and, desc, eq, type SQL, sql } from "drizzle-orm";
import { type Context, Hono } from "hono";
import type { Db } from "../db/client.js";
import {
  articleGroups,
  articleProgress,
  articleReports,
  articles,
  groups,
  profiles,
} from "../db/schema.js";
import type { Env } from "../env.js";
import { clientIp, recordAudit } from "../lib/audit.js";
import { ApiError, type Caller, errorResponse, getCaller, requireAdmin } from "../lib/authz.js";
import { learnerOnly } from "../lib/learner-scope.js";

type AdminArticlesEnv = { Bindings: Env; Variables: { db: Db; caller: Caller } };
export const adminArticlesRoute = new Hono<AdminArticlesEnv>();

const ROOT = "/api/admin/articles";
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

const openReportsOf = sql<number>`(select count(*) from ${articleReports}
  where ${articleReports.articleId} = ${articles.id} and ${articleReports.resolvedAt} is null)`;

function articleSummaries(db: Db, filter?: SQL) {
  const learnerProgress = sql`${articleProgress.articleId} = ${articles.id}
    and ${learnerOnly(articleProgress.userId)}`;
  return (
    db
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
        audience: articles.audience,
        authorName: profiles.displayName,
        groupNames: sql<string>`(select json_group_array(name) from (
        select ${groups.name} as name from ${articleGroups}
        join ${groups} on ${groups.id} = ${articleGroups.groupId}
        where ${articleGroups.articleId} = ${articles.id}
        order by ${groups.name}, ${groups.id}))`,
        openReports: openReportsOf,
        opened: sql<number>`(select count(${articleProgress.openedAt}) from ${articleProgress}
        where ${learnerProgress})`,
        passed: sql<number>`(select count(${articleProgress.passedAt}) from ${articleProgress}
        where ${learnerProgress})`,
      })
      .from(articles)
      .leftJoin(profiles, eq(profiles.id, articles.authorId))
      .where(filter)
      // 未解決の報告のある記事を、報告の多い順に先頭へ。残りは更新の新しい順。
      .orderBy(sql`${openReportsOf} desc`, desc(articles.updatedAt), articles.id)
  );
}

function groupNamesOf(audience: string, json: string): string[] {
  return audience === "groups" ? (JSON.parse(json) as string[]) : [];
}

function summarize(row: Awaited<ReturnType<typeof articleSummaries>>[number]): AdminArticleSummary {
  const {
    publishedAt,
    updatedAt,
    opened,
    passed,
    authorName,
    groupNames,
    openReports,
    ...article
  } = row;
  return {
    ...article,
    authorName: authorName ?? null,
    groupNames: groupNamesOf(article.audience, groupNames),
    openReports: Number(openReports),
    publishedAt: publishedAt?.toISOString() ?? null,
    updatedAt: updatedAt.toISOString(),
    learnerCount: { opened, passed },
  };
}

adminArticlesRoute.get(ROOT, async (c) => {
  const rows = await articleSummaries(c.var.db);
  return c.json(rows.map(summarize));
});

// `:id` より先に登録する。後だと report-count が記事 ID として読まれる。
adminArticlesRoute.get(`${ROOT}/report-count`, async (c) => {
  const [row] = await c.var.db
    .select({ count: sql<number>`count(distinct ${articleReports.articleId})`.mapWith(Number) })
    .from(articleReports)
    .where(sql`${articleReports.resolvedAt} is null`);
  const result: AdminArticleReportCount = { count: row?.count ?? 0 };
  return c.json(result);
});

adminArticlesRoute.get(`${ROOT}/:id`, async (c) => {
  const { db } = c.var;
  const id = c.req.param("id");
  // 記事・グループ名・報告を同じ時点で読む。
  const [[row], groupRows, reportRows] = await db.batch([
    db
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
        authorName: profiles.displayName,
        revision: articles.revision,
        publishedAt: articles.publishedAt,
        updatedAt: articles.updatedAt,
        withdrawReason: articles.withdrawReason,
      })
      .from(articles)
      .leftJoin(profiles, eq(profiles.id, articles.authorId))
      .where(eq(articles.id, id)),
    db
      .select({ name: groups.name })
      .from(articleGroups)
      .innerJoin(groups, eq(groups.id, articleGroups.groupId))
      .where(eq(articleGroups.articleId, id))
      .orderBy(groups.name, groups.id),
    db
      .select({
        reason: articleReports.reason,
        createdAt: articleReports.createdAt,
        resolvedAt: articleReports.resolvedAt,
        reporterName: profiles.displayName,
      })
      .from(articleReports)
      .leftJoin(profiles, eq(profiles.id, articleReports.reporterId))
      .where(eq(articleReports.articleId, id))
      .orderBy(desc(articleReports.createdAt), articleReports.reporterId),
  ]);
  if (!row) throw new ApiError("記事が見つかりません", 404);
  const reports: ArticleReport[] = reportRows.map((report) => ({
    reason: report.reason,
    createdAt: report.createdAt.toISOString(),
    resolvedAt: report.resolvedAt?.toISOString() ?? null,
    reporterName: report.reporterName ?? null,
  }));
  const { publishedAt, updatedAt, authorName, ...article } = row;
  const result: AdminArticleDetail = {
    ...article,
    authorName: authorName ?? null,
    publishedAt: publishedAt?.toISOString() ?? null,
    updatedAt: updatedAt.toISOString(),
    groupNames: row.audience === "groups" ? groupRows.map(({ name }) => name) : [],
    reports,
  };
  return c.json(result);
});

// 管理者ができるのは「取り下げ」と「問題なしとして閉じる」だけ。公開・下書きへの変更は作者の操作。
adminArticlesRoute.patch(`${ROOT}/:id`, async (c) => {
  const body = await c.req.json<Record<string, unknown> | null>().catch(() => null);
  const action = body?.action;
  if (action !== "withdraw" && action !== "resolve") {
    throw new ApiError("操作を確認してください", 400);
  }
  const { db, caller } = c.var;
  const id = c.req.param("id");
  const now = new Date();
  if (action === "resolve") {
    const [, [row]] = await db.batch([
      db
        .update(articleReports)
        .set({ resolvedAt: now })
        .where(and(eq(articleReports.articleId, id), sql`${articleReports.resolvedAt} is null`)),
      articleSummaries(db, eq(articles.id, id)),
    ]);
    if (!row) throw new ApiError("記事が見つかりません", 404);
    await auditArticle(c, "article_reports_resolve", id);
    return c.json(summarize(row));
  }

  const reason = typeof body?.reason === "string" ? body.reason.trim() : "";
  if (reason.length < 1 || [...reason].length > ARTICLE_REPORT_REASON_MAX) {
    throw new ApiError(
      `取り下げの理由は 1〜${ARTICLE_REPORT_REASON_MAX} 文字で入力してください`,
      400,
    );
  }
  const published = and(eq(articles.id, id), eq(articles.status, "published"));
  // 報告の解決は、公開中の記事を取り下げるときだけ (同じ batch で状態と一緒に動かす)。
  const [, withdrawn, [row]] = await db.batch([
    db
      .update(articleReports)
      .set({ resolvedAt: now })
      .where(
        and(
          eq(articleReports.articleId, id),
          sql`${articleReports.resolvedAt} is null`,
          sql`exists (select 1 from ${articles} where ${published})`,
        ),
      ),
    db
      .update(articles)
      .set({
        status: "withdrawn",
        withdrawnBy: caller.id,
        withdrawReason: reason,
        // 作者の古い画面は 409 になり、読み込み直すと理由が見える。
        revision: sql`${articles.revision} + 1`,
        updatedAt: now,
      })
      .where(published)
      .returning({ id: articles.id }),
    articleSummaries(db, eq(articles.id, id)),
  ]);
  if (!withdrawn.length) {
    const [exists] = await db.select({ id: articles.id }).from(articles).where(eq(articles.id, id));
    throw exists
      ? new ApiError("公開中の記事だけ取り下げられます", 409)
      : new ApiError("記事が見つかりません", 404);
  }
  await auditArticle(c, "article_withdraw", id, { reasonLength: [...reason].length });
  if (!row) throw new ApiError("記事が見つかりません", 404);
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
