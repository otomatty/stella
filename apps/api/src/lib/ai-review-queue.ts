/**
 * AI レビューの待ち行列。リースと直近 60 秒の取得数を同じ D1 の文で確かめる。
 */
import { and, eq, isNull, lt, or, sql } from "drizzle-orm";
import type { Db } from "../db/client.js";
import { aiReviewJobs } from "../db/schema.js";

/** AI を呼ぶ回数の上限 (AI エンドポイントの `AI_RATE_LIMITER` と同じ 60 秒に 20 回)。 */
export const AI_REVIEW_RATE_LIMIT = { limit: 20, windowMs: 60_000 };
/**
 * AI の呼び出しをやり直す上限。超えたら呼び出し側で「AI が判定できなかった」として確定する。
 * 想定外の失敗 (例外) も同じ上限で止める (リースを取った回数で数える)。
 */
export const MAX_AI_REVIEW_ATTEMPTS = 3;
/** 提出直後 (waitUntil は応答後 30 秒まで) と cron の、AI 1 回あたりの待ち時間。 */
export const AI_REVIEW_TIMEOUTS = { afterSubmit: 20_000, sweep: 60_000 };
/** やり直しまでの間隔 (1 回目の失敗 → 1 分、2 回目 → 5 分)。 */
const RETRY_BACKOFF_MS = [60_000, 300_000];
/** 提出に当てるときのロック待ちで取れなかった場合の、次の試行までの間隔。 */
const BUSY_BACKOFF_MS = AI_REVIEW_RATE_LIMIT.windowMs;
/** 終わった行を消すまでの期間。リースの数え方に使うのは直近 60 秒だけ。 */
const FINISHED_RETENTION_MS = 24 * 60 * 60 * 1000;

export interface LeasedJob {
  submissionId: string;
  attempts: number;
  leaseId: string;
}

/**
 * 処理できる行を 1 件リースする。上限に達しているか、処理できる行が無ければ null。
 * 「直近の呼び出し数を数える → 空いていれば取る」を 1 文で行う。
 */
export async function leaseAiReviewJob(
  db: Db,
  opts: { now: number; leaseMs: number; submissionId?: string },
): Promise<LeasedJob | null> {
  const now = new Date(opts.now);
  const leaseId = crypto.randomUUID();
  const available = and(
    eq(aiReviewJobs.state, "queued"),
    or(isNull(aiReviewJobs.leaseUntil), lt(aiReviewJobs.leaseUntil, now)),
  );
  const next = db
    .select({ id: aiReviewJobs.submissionId })
    .from(aiReviewJobs)
    .where(
      and(
        available,
        sql`${aiReviewJobs.nextAttemptAt} <= ${opts.now}`,
        opts.submissionId ? eq(aiReviewJobs.submissionId, opts.submissionId) : undefined,
      ),
    )
    .orderBy(aiReviewJobs.nextAttemptAt, aiReviewJobs.enqueuedAt)
    .limit(1);
  const [leased] = await db
    .update(aiReviewJobs)
    .set({
      leaseId,
      leasedAt: now,
      leaseUntil: new Date(opts.now + opts.leaseMs),
      attempts: sql`${aiReviewJobs.attempts} + 1`,
    })
    .where(
      and(
        sql`${aiReviewJobs.submissionId} = (${next})`,
        available,
        sql`(select count(*) from ai_review_jobs where leased_at > ${
          opts.now - AI_REVIEW_RATE_LIMIT.windowMs
        }) < ${AI_REVIEW_RATE_LIMIT.limit}`,
      ),
    )
    .returning({ submissionId: aiReviewJobs.submissionId, attempts: aiReviewJobs.attempts });
  return leased ? { ...leased, leaseId } : null;
}

/** リースを持ったまま行を閉じる (完了)。リースを失っていたら何もしない。 */
async function finishJob(db: Db, job: LeasedJob, now: number, error: string | null = null) {
  await db
    .update(aiReviewJobs)
    .set({
      state: "done",
      finishedAt: new Date(now),
      leaseUntil: null,
      lastError: error?.slice(0, 500) ?? null,
    })
    .where(
      and(
        eq(aiReviewJobs.submissionId, job.submissionId),
        eq(aiReviewJobs.leaseId, job.leaseId),
        eq(aiReviewJobs.state, "queued"),
      ),
    );
}

/** リースを返して、時間を空けてやり直す。 */
async function releaseJob(db: Db, job: LeasedJob, now: number, delayMs: number, error: string) {
  await db
    .update(aiReviewJobs)
    .set({
      leaseUntil: null,
      nextAttemptAt: new Date(now + delayMs),
      lastError: error.slice(0, 500),
    })
    .where(
      and(
        eq(aiReviewJobs.submissionId, job.submissionId),
        eq(aiReviewJobs.leaseId, job.leaseId),
        eq(aiReviewJobs.state, "queued"),
      ),
    );
}

export type JobOutcome = "applied" | "superseded" | "retry" | "busy" | "skipped" | "gave-up";

type JobResult =
  | { status: "applied" | "superseded" | "skipped" }
  | { status: "retry" | "busy"; detail: string };

/**
 * 待ち行列を処理する。`submissionId` を渡すとその提出だけを見る (提出直後の waitUntil)。
 * 上限に達したか処理できる行が無くなったら終わる。残りは次の cron が拾う。
 */
export async function processAiReviewQueue(
  db: Db,
  process: (job: LeasedJob, finalAttempt: boolean) => Promise<JobResult>,
  opts: {
    timeoutMs: number;
    maxJobs: number;
    concurrency?: number;
    submissionId?: string;
    now?: () => number;
    retryOnError?: boolean;
  },
): Promise<JobOutcome[]> {
  const now = opts.now ?? Date.now;
  const outcomes: JobOutcome[] = [];
  let budget = opts.maxJobs;
  const worker = async () => {
    while (budget > 0) {
      budget--;
      const job = await leaseAiReviewJob(db, {
        now: now(),
        // リースは処理の上限 (AI の待ち時間 + DB とロック待ち) より長くする。
        leaseMs: opts.timeoutMs + 60_000,
        submissionId: opts.submissionId,
      });
      if (!job) return;
      try {
        const finalAttempt = job.attempts >= MAX_AI_REVIEW_ATTEMPTS;
        const result = await process(job, finalAttempt);
        if (result.status === "busy") {
          await releaseJob(db, job, now(), BUSY_BACKOFF_MS, result.detail);
        } else if (result.status === "retry") {
          if (finalAttempt) {
            await finishJob(db, job, now(), result.detail);
            outcomes.push("gave-up");
            continue;
          }
          const delay = RETRY_BACKOFF_MS[job.attempts - 1] ?? RETRY_BACKOFF_MS[0];
          await releaseJob(db, job, now(), delay, result.detail);
        } else {
          await finishJob(db, job, now());
        }
        outcomes.push(result.status);
      } catch (e) {
        console.error("[ai-review] job failed", job.submissionId, e);
        const error = e instanceof Error ? e.message : "unknown";
        if (job.attempts >= MAX_AI_REVIEW_ATTEMPTS && !opts.retryOnError) {
          await finishJob(db, job, now(), error);
          outcomes.push("gave-up");
        } else {
          await releaseJob(db, job, now(), RETRY_BACKOFF_MS[0], error);
          outcomes.push("retry");
        }
      }
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, opts.concurrency ?? 1) }, worker));
  return outcomes;
}

/** cron: 古い終了済みの行を消す。 */
export async function runAiReviewSweep(db: Db, now: () => number = Date.now) {
  await db
    .delete(aiReviewJobs)
    .where(
      and(
        sql`${aiReviewJobs.state} in ('done', 'cancelled')`,
        lt(aiReviewJobs.finishedAt, new Date(now() - FINISHED_RETENTION_MS)),
      ),
    );
}
