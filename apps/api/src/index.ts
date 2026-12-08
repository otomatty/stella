/**
 * STELLA API — Cloudflare Workers + Hono エントリ。
 */

import { Hono } from "hono";
import { cors } from "hono/cors";

import type { Env } from "./env.js";
import { getDb } from "./db/client.js";
import { processProblemStyleReviews } from "./lib/problem-style-review.js";
import { runAiReviewSweep } from "./lib/ai-review-queue.js";
import { runSubmissionOrphanCleanup } from "./lib/submission-orphan-cleanup.js";
import { resolveCorsOrigin } from "./lib/cors.js";
import { DEV_MODE_HEADER, LEGACY_DEV_MODE_HEADER } from "./lib/skill-map-data.js";
import { adminRoute } from "./routes/admin.js";
import { authRoute } from "./routes/auth.js";
import { analyticsRoute } from "./routes/analytics.js";
import { auditLogsRoute } from "./routes/audit-logs.js";
import { certificatesRoute } from "./routes/certificates.js";
import { cmsRoute } from "./routes/cms.js";
import { enrollmentPresetsRoute } from "./routes/enrollment-presets.js";
import { enrollmentsRoute } from "./routes/enrollments.js";
import { healthzRoute } from "./routes/healthz.js";
import { lessonProgressRoute } from "./routes/lesson-progress.js";
import { lessonCommentsRoute } from "./routes/lesson-comments.js";
import { meRoute } from "./routes/me.js";
import { onboardingRoute } from "./routes/onboarding.js";
import { notifyStumbles } from "./lib/stumble-alerts.js";
import { notifyGroupReactionDigests } from "./lib/group-reaction-digest.js";
import { runGroupWeeklyGoals } from "./lib/group-weekly-goals.js";
import { runMentorMemoCron } from "./lib/mentor-memo.js";
import { mentorMemosRoute } from "./routes/mentor-memos.js";
import { notificationsRoute } from "./routes/notifications.js";
import { publicContentRoute } from "./routes/public-content.js";
import { quizRoute } from "./routes/quiz.js";
import { tasksRoute } from "./routes/tasks.js";
import { staffStagesRoute } from "./routes/staff-stages.js";
import { taskSupportRoute } from "./routes/task-support.js";
import { r2MaintenanceRoute } from "./routes/r2-maintenance.js";
import { reportsRoute } from "./routes/reports.js";
import { reviewDeskRoute } from "./routes/review-desk.js";
import { searchRoute } from "./routes/search.js";
import { skillMapRoute } from "./routes/skill-map.js";
import { booksRoute } from "./routes/books.js";
import { articlesRoute } from "./routes/articles.js";
import { placementRoute } from "./routes/placement.js";
import { stageStartRoute } from "./routes/stage-start.js";
import { taskManualCompletionRoute } from "./routes/task-manual-completion.js";
import { stageGrantsRoute } from "./routes/stage-grants.js";
import { srsRoute } from "./routes/srs.js";
import { srsTrainingRoute } from "./routes/srs-training.js";
import { stageOffersRoute } from "./routes/stage-offers.js";
import { pointsRoute } from "./routes/points.js";
import { variantReviewsRoute } from "./routes/variant-reviews.js";
import { studyActivityRoute } from "./routes/study-activity.js";
import { submissionsRoute } from "./routes/submissions.js";
import { supportRoute } from "./routes/support.js";

import { integrationsRoute } from "./routes/integrations.js";
import { adminGroupsRoute } from "./routes/admin-groups.js";
import { adminArticlesRoute } from "./routes/admin-articles.js";
import { groupsRoute } from "./routes/groups.js";
import { adminIntegrationsRoute } from "./routes/admin-integrations.js";

const app = new Hono<{ Bindings: Env }>();

app.use("/api/*", async (c, next) => {
  const corsMiddleware = cors({
    // null を返すと Access-Control-Allow-Origin ヘッダ自体が送られない (= 不許可)。
    origin: (origin) => resolveCorsOrigin(origin, c.env.ALLOWED_ORIGINS),
    allowMethods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    // 画面が付ける独自ヘッダはここに挙げないと **全ての API 呼び出しが CORS で落ちる**
    // (プリフライトの Access-Control-Allow-Headers に載らないため)。増やしたら必ず足す。
    allowHeaders: ["Content-Type", "Authorization", DEV_MODE_HEADER, LEGACY_DEV_MODE_HEADER],
  });
  return corsMiddleware(c, next);
});

app.route("/", integrationsRoute);
app.route("/", adminIntegrationsRoute);
app.route("/", adminGroupsRoute);
app.route("/", adminArticlesRoute);
app.route("/", groupsRoute);
app.route("/", healthzRoute);
app.route("/", authRoute);
app.route("/", adminRoute);
app.route("/", lessonProgressRoute);
app.route("/", studyActivityRoute);
app.route("/", srsRoute);
app.route("/", srsTrainingRoute);
app.route("/", pointsRoute);
app.route("/", stageOffersRoute);
app.route("/", variantReviewsRoute);
app.route("/", meRoute);
app.route("/", onboardingRoute);
app.route("/", mentorMemosRoute);
app.route("/", enrollmentsRoute);
app.route("/", enrollmentPresetsRoute);
app.route("/", skillMapRoute);
app.route("/", stageStartRoute);
app.route("/", placementRoute);
app.route("/", booksRoute);
app.route("/", articlesRoute);
app.route("/", stageGrantsRoute);
app.route("/", taskManualCompletionRoute);
app.route("/", auditLogsRoute);
app.route("/", notificationsRoute);
app.route("/", quizRoute);
app.route("/", tasksRoute);
app.route("/", staffStagesRoute);
app.route("/", taskSupportRoute);
app.route("/", certificatesRoute);
app.route("/", analyticsRoute);
app.route("/", reportsRoute);
app.route("/", reviewDeskRoute);
app.route("/", submissionsRoute);
app.route("/", supportRoute);
// ログインなしで読める教材 (Issue #41)。認証付きの経路とは分け、ここだけが印のあるレッスンを返す。
app.route("/", publicContentRoute);
app.route("/", cmsRoute);
app.route("/", lessonCommentsRoute);
app.route("/", r2MaintenanceRoute);
app.route("/", searchRoute);

export default {
  fetch: app.fetch,
  async scheduled(controller: ScheduledController, env: Env, ctx: ExecutionContext) {
    if (controller.cron === "* * * * *") {
      const db = getDb(env);
      ctx.waitUntil(
        processProblemStyleReviews(db, env)
          .then(() => runAiReviewSweep(db))
          .catch((error) => console.error("[cron] problem style review failed", error)),
      );
      return;
    }
    ctx.waitUntil(
      runSubmissionOrphanCleanup(env, getDb(env)).catch((e) => {
        console.error("[cron] submission orphan cleanup failed", e);
      }),
    );
    ctx.waitUntil(
      notifyStumbles(getDb(env)).catch((e) => {
        console.error("[cron] stumble notification failed", e);
      }),
    );
    ctx.waitUntil(
      notifyGroupReactionDigests(getDb(env)).catch((e) => {
        console.error("[cron] group reaction digest failed", e);
      }),
    );
    ctx.waitUntil(
      runGroupWeeklyGoals(getDb(env)).catch((e) => {
        console.error("[cron] group weekly goals failed", e);
      }),
    );
    // 週次の育成メモ。前の週のぶんを積み、数件ずつ書く (受講者が待たないので急がない)。
    ctx.waitUntil(
      runMentorMemoCron(env, getDb(env)).catch((e) => {
        console.error("[cron] mentor memo failed", e);
      }),
    );
  },
};
