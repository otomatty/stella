/**
 * レッスン進捗の upsert 文を D1 のバインド上限内に分割する。
 *
 * 1 文に 12 行以上を載せると `D1_ERROR: too many SQL variables` で 500 になる
 * (1 行 9 変数、 上限 100)。 学習ログの加算は更新前の `lesson_progress` を読むため、
 * 同じチャンクの進捗 upsert より前に置き、 チャンクごとに batch する
 * (途中失敗して再送しても LWW で増分は 0 になる)。
 */

import { type SQL, sql } from "drizzle-orm";
import {
  MAX_PROGRESS_SYNC_ROWS,
  type NormalizedProgressRow,
} from "@stella/shared/study/progress-sync";

import type { Db } from "../db/client.js";
import { lessonProgress } from "../db/schema.js";
import { ApiError } from "./authz.js";
import { chunk, rowsPerInsert } from "./enrollment-bulk.js";
import { hasOnlyManualTaskPass, legacyTaskPassAt } from "./task-pass-source.js";
import {
  loadProblemRevisionHashes,
  countableProblemResults,
  type ProblemHashCache,
  readFolderFiles,
  submittedProblemImportSpecifiers,
} from "./task-problem-hashes.js";
import { buildStudyActivityHourIncrement, buildStudyActivityIncrement } from "./study-activity.js";

/** D1 の Worker 1 呼び出しあたりのクエリ上限 (有料プラン)。 batch の各文が 1 カウント。 */
export const D1_MAX_QUERIES_PER_INVOCATION = 1000;
/** 認証・入力検証などに必要なクエリ枠。 */
export const PROGRESS_WRITE_QUERY_HEADROOM = 20;
const STAGE_LOOKUP_ROWS_PER_QUERY = 90;
/**
 * 自動判定には候補ステージの読み出し約 80 文と、発行 1 ステージあたり約 13 文
 * (ロック取得・再判定・発行・監査・通知・解放) がかかる。発行は最大 15 ステージ。
 */
const AUTO_COMPLETION_QUERY_BUDGET = 275;
/**
 * 受付上限は 1 リクエスト 600 行。クライアントの進捗ストアが flush 時に同じ値で
 * 分割送信するため、正本は `@stella/shared/study/progress-sync` に置く。
 * 日別ログ・進捗 upsert・ステージ解決・修了の自動判定・認証に必要な文を先に確保する
 * (`planLessonProgressWrites` のクエリ収支を参照)。
 */
export { MAX_PROGRESS_SYNC_ROWS };

export function assertProgressSyncSize(count: number): void {
  if (count > MAX_PROGRESS_SYNC_ROWS) {
    throw new ApiError(`一度に同期できる進捗は ${MAX_PROGRESS_SYNC_ROWS} 件までです`, 400);
  }
}

/** 問題のレッスン (`lessons.problem_id`)。完了は提出で決める。 */
export function isProblemStepLesson(lessonId: SQL) {
  return sql<number>`exists (
    select 1 from lessons problem_lesson
    where problem_lesson.id = ${lessonId} and problem_lesson.problem_id is not null
  )`;
}

export const problemTaskOverviewTasks = sql`
  select id, lesson_id from tasks
  where active = 1 and variant_of is null and lesson_id is not null
    and case when json_valid(definition) then json_array_length(definition, '$.problems') > 0 end
`;

export function isProblemTaskOverviewLesson(lessonId: SQL) {
  return sql<number>`(${lessonId} in (select lesson_id from (${problemTaskOverviewTasks})))`;
}

/**
 * 本人について、完了をサーバーが決めるレッスン (問題のレッスンと課題一覧のレッスン)。
 *
 * これらの完了は取り消されることがある (課題の版が変わって提出が数えられなくなる、管理者が
 * 手動の完了を取り消すなど)。取り消したあとは `GET /api/lesson-progress` が行を返さず、
 * 手動の完了の取り消しでは提出や課題の進捗の記録も消える。Web が手元の完了を OR で残さない
 * よう、本人が関わるステージ (受講登録・提出や課題の進捗の記録・レッスンの進捗がある) の
 * 対象レッスンの ID をこれで別に返す (#288)。
 */
export async function loadServerDecidedLessonIds(db: Db, userId: string): Promise<string[]> {
  const rows = await db.all<{ lessonId: string }>(sql`
    with touched_tasks as (
      select task_id from task_problem_results where user_id = ${userId}
      union
      select task_id from task_progress where user_id = ${userId}
    ), user_stages as (
      select stage_id from enrollments where user_id = ${userId}
      union
      select s.stage_id from tasks t join sections s on s.id = t.section_id
      where t.id in (select task_id from touched_tasks)
      union
      select s.stage_id from lesson_progress lp
      join lessons l on l.id = lp.lesson_id
      join sections s on s.id = l.section_id
      where lp.user_id = ${userId}
    )
    select p.id lessonId from lessons p
    join sections s on s.id = p.section_id
    where p.problem_id is not null and s.stage_id in (select stage_id from user_stages)
    union
    select t.lesson_id from (${problemTaskOverviewTasks}) t
    join lessons l on l.id = t.lesson_id
    join sections s on s.id = l.section_id
    where s.stage_id in (select stage_id from user_stages)
  `);
  return rows.map((row) => row.lessonId);
}

/** 一覧レッスンの完了は課題の現在の合格状態から決める。本人の活動を集計するときは、手動と旧形式から引き継いだ合格を除く。 */
export async function loadPassedOverviewLessons(
  db: Db,
  userIds: readonly string[],
  lessonIds?: readonly string[],
  options?: { forActivity?: boolean },
) {
  if (userIds.length === 0 || lessonIds?.length === 0) return [];
  const activityFilter = options?.forActivity
    ? sql`and not ${hasOnlyManualTaskPass(sql`task_progress.user_id`, sql`task_progress.task_id`)}
      and ${legacyTaskPassAt()} is null`
    : sql``;
  return db.all<{ userId: string; lessonId: string; stageId: string; updatedAt: number }>(sql`
    select task_progress.user_id userId, t.lesson_id lessonId, s.stage_id stageId,
      max(coalesce(task_progress.passed_at, task_progress.updated_at)) updatedAt
    from task_progress
    join (${problemTaskOverviewTasks}) t on t.id = task_progress.task_id
    join lessons l on l.id = t.lesson_id
    join sections s on s.id = l.section_id
    where task_progress.user_id in (select value from json_each(${JSON.stringify(userIds)}))
      and task_progress.status in ('passed', 'ai-passed')
      ${activityFilter}
      ${lessonIds ? sql`and t.lesson_id in (select value from json_each(${JSON.stringify(lessonIds)}))` : sql``}
    group by task_progress.user_id, t.lesson_id, s.stage_id
  `);
}

/** 問題のステップは保存済みの完了フラグより、現在数えられる提出を優先する。 */
export async function loadCompletedProblemSteps(
  db: Db,
  userIds: readonly string[],
  lessonIds?: readonly string[],
  cache?: ProblemHashCache,
  options?: { deferCode?: boolean; excludeLegacyPass?: boolean },
) {
  if (userIds.length === 0 || lessonIds?.length === 0) return [];
  type LegacyStep = {
    userId: string;
    lessonId: string;
    stageId: string;
    updatedAt: number;
    firstPassedAt: number;
    source: "legacy-pass";
  };
  const results = await db.all<
    | LegacyStep
    | {
        rowId: number;
        userId: string;
        lessonId: string | null;
        stageId: string | null;
        taskId: string;
        problemId: string;
        contentHash: string;
        creditHash: string | null;
        currentHash: string;
        status: string | null;
        updatedAt: number;
        firstPassedAt: number;
        source: "tests" | "manual";
        path: string;
        sha256: string;
        code?: string | null;
        filesJson?: string | null;
        files?: readonly { path: string; content: string }[] | null;
        importSpecifiers?: readonly string[] | null;
      }
  >(sql`
    with problem_users as (select value from json_each(${JSON.stringify(userIds)}))
    ${
      options?.excludeLegacyPass
        ? sql``
        : sql`,
      scoped_lessons as (
        select p.id, p.problem_id, p.problem_task_id, s.stage_id
        from lessons p
        join sections s on s.id = p.section_id
        where p.problem_id is not null
        ${lessonIds ? sql`and p.id in (select value from json_each(${JSON.stringify(lessonIds)}))` : sql``}
      ), legacy_passes as materialized (
        select task_progress.user_id, task_progress.task_id, ${legacyTaskPassAt()} passed_at
        from task_progress
        where task_progress.user_id in problem_users
          and task_progress.status in ('passed', 'ai-passed')
          and task_progress.task_id in (select problem_task_id from scoped_lessons)
      )
    `
    }
    select r.rowid rowId, r.user_id userId, p.id lessonId, s.stage_id stageId, r.task_id taskId, r.problem_id problemId,
      r.content_hash contentHash, r.credit_hash creditHash, t.content_hash currentHash, tp.status, r.updated_at updatedAt,
      r.first_passed_at firstPassedAt, r.source, r.path, r.sha256${options?.deferCode ? sql`` : sql`, r.code, r.files filesJson`}
    from task_problem_results r
    join tasks t on t.id = r.task_id
    left join lessons p on p.problem_task_id = r.task_id and p.problem_id = r.problem_id
    left join sections s on s.id = p.section_id
    left join task_progress tp on tp.task_id = r.task_id and tp.user_id = r.user_id
    where r.user_id in problem_users
      and coalesce(r.style_status, '') not in ('pending', 'fix')
      ${options?.excludeLegacyPass ? sql`and (r.credit_hash is null or r.path <> '')` : sql``}
      and r.task_id in (select scope.problem_task_id from lessons scope
        where scope.problem_id is not null
        ${lessonIds ? sql`and scope.id in (select value from json_each(${JSON.stringify(lessonIds)}))` : sql``})
    ${
      options?.excludeLegacyPass
        ? sql``
        : sql`
      union all
      select null, lp.user_id, p.id, p.stage_id, null, null, null, null, null, null,
        lp.passed_at, lp.passed_at, 'legacy-pass', null, null${options?.deferCode ? sql`` : sql`, null, null`}
      from legacy_passes lp
      join tasks t on t.id = lp.task_id and t.active = 1
      join task_revisions v on v.task_id = t.id and v.content_hash = t.content_hash
      join scoped_lessons p on p.problem_task_id = t.id
      where lp.passed_at is not null
        and exists (select 1 from json_each(
          case when json_valid(v.definition) then v.definition end, '$.problems'
        ) problem where case when problem.type = 'object'
          then json_extract(problem.value, '$.id') end = p.problem_id)
    `
    }
  `);
  const rows = results.filter((row) => row.source !== "legacy-pass");
  for (const row of rows)
    if (row.filesJson !== undefined) row.files = readFolderFiles(row.filesJson);
  const groups = new Map<string, typeof rows>();
  for (const row of rows) {
    const key = JSON.stringify([row.userId, row.taskId]);
    const group = groups.get(key) ?? [];
    group.push(row);
    groups.set(key, group);
  }
  const scopes = [...groups.values()].map((group) => ({
    taskId: group[0].taskId,
    currentHash: group[0].currentHash,
    rows: group,
    taskPassed: group[0].status === "passed" || group[0].status === "ai-passed",
  }));
  const hashes = await loadProblemRevisionHashes(db, scopes, cache);
  const requested = lessonIds && new Set(lessonIds);
  while (true) {
    const needed = new Set<(typeof rows)[number]>();
    const completed = scopes.flatMap(({ taskId, currentHash, taskPassed, rows }) =>
      countableProblemResults(rows, currentHash, taskPassed, hashes.get(taskId), (row) =>
        needed.add(row),
      ).flatMap(
        ({ userId, lessonId, stageId, updatedAt, firstPassedAt, source, creditHash, path }) => {
          if (!lessonId || (requested && !requested.has(lessonId))) return [];
          // 0126 で旧ドリル1件から増えた19件だけは提出ファイルがない。進捗には含めて、
          // 同じ結果を管理画面の XP・活動の集計に使う場合にも新しい提出と区別する。
          const origin = creditHash && path === "" ? ("legacy-pass" as const) : source;
          return [{ userId, lessonId, stageId, updatedAt, firstPassedAt, source: origin }];
        },
      ),
    );
    if (needed.size === 0) {
      const actual = new Set(
        completed.map(({ userId, lessonId }) => JSON.stringify([userId, lessonId])),
      );
      return [
        ...completed,
        ...results.flatMap((row) =>
          row.source === "legacy-pass" && !actual.has(JSON.stringify([row.userId, row.lessonId]))
            ? [
                {
                  userId: row.userId,
                  lessonId: row.lessonId,
                  stageId: row.stageId,
                  updatedAt: row.updatedAt,
                  firstPassedAt: row.firstPassedAt,
                  source: row.source,
                },
              ]
            : [],
        ),
      ];
    }
    // 旧版の照合に必要な本文だけを取得する。依存先が現行版でも照合の対象になる。
    // フォルダー問題の JSON を含めても D1 の結果上限に収まる件数で読む。
    for (const batch of chunk([...needed], 20)) {
      const keys = batch.map((row) => [
        row.rowId,
        row.userId,
        row.taskId,
        row.problemId,
        row.contentHash,
        row.updatedAt,
        row.sha256,
      ]);
      const codes = await db.all<{ rowId: number; code: string; files: string | null }>(sql`
        select r.rowid rowId, r.code, r.files
        from json_each(${JSON.stringify(keys)}) k
        join task_problem_results r on r.rowid = json_extract(k.value, '$[0]')
          and r.user_id = json_extract(k.value, '$[1]')
          and r.task_id = json_extract(k.value, '$[2]')
          and r.problem_id = json_extract(k.value, '$[3]')
          and r.content_hash = json_extract(k.value, '$[4]')
          and r.updated_at = json_extract(k.value, '$[5]')
          and r.sha256 = json_extract(k.value, '$[6]')
      `);
      const byId = new Map(codes.map((row) => [row.rowId, row]));
      for (const row of batch) {
        const saved = byId.get(row.rowId);
        row.files = readFolderFiles(saved?.files ?? null);
        row.importSpecifiers = saved
          ? submittedProblemImportSpecifiers(row.path, saved.code)
          : null;
      }
    }
  }
}

type ProgressValue = {
  userId: string;
  lessonId: string;
  completed: boolean;
  completedAt: SQL;
  lastPage: number | null;
  viewedPages: number[];
  watchedSec: number | null;
  updatedAt: Date;
};

// SQLite のサーバー時刻。バインドを追加せずミリ秒まで記録する。
export const lessonCompletionTime = sql`cast(strftime('%s', 'now') as integer) * 1000
  + cast(substr(strftime('%f', 'now'), 4) as integer)`;

export function updatedLessonCompletedAt(completed: SQL) {
  return sql`case
    when not (${completed}) then null
    when ${lessonProgress.completed} = 1 then ${lessonProgress.completedAt}
    else ${lessonCompletionTime}
  end`;
}

function toValues(userId: string, rows: readonly NormalizedProgressRow[]): ProgressValue[] {
  return rows.map((r) => ({
    userId,
    lessonId: r.lessonId,
    completed: r.completed,
    completedAt: r.completed ? lessonCompletionTime : sql`null`,
    lastPage: r.lastPage,
    viewedPages: r.viewedPages,
    watchedSec: r.watchedSec,
    updatedAt: new Date(r.updatedAtMs),
  }));
}

function buildProgressUpsert(db: Db, values: ProgressValue[]) {
  const completed = sql`excluded.completed`;
  const newer = sql`excluded.updated_at > ${lessonProgress.updatedAt}`;
  return db
    .insert(lessonProgress)
    .values(values)
    .onConflictDoUpdate({
      target: [lessonProgress.userId, lessonProgress.lessonId],
      set: {
        completed,
        completedAt: updatedLessonCompletedAt(completed),
        lastPage: sql`case when ${newer} then excluded.last_page else ${lessonProgress.lastPage} end`,
        viewedPages: sql`case when ${newer} then excluded.viewed_pages else ${lessonProgress.viewedPages} end`,
        watchedSec: sql`case when ${newer} then excluded.watched_sec else ${lessonProgress.watchedSec} end`,
        updatedAt: sql`max(excluded.updated_at, ${lessonProgress.updatedAt})`,
      },
      setWhere: newer,
    });
}

/**
 * 進捗行を D1 上限内の batch に分割する。 各 batch は
 * `[日別・時間帯別の加算…, lesson_progress upsert]` の順。
 *
 * N = 600 で全行が学習ログ対象でも、日別 N + upsert ceil(N/11) +
 * ステージ解決 ceil(N/90) + 自動判定 275 + その他 20 = 957 文で収まる。
 * 時間帯別の加算には必要な文を確保したあとの枠を、対象行の先頭から使う。
 */
export function planLessonProgressWrites(
  db: Db,
  userId: string,
  rows: readonly NormalizedProgressRow[],
) {
  if (rows.length === 0) return [];
  const perInsert = rowsPerInsert((n) =>
    buildProgressUpsert(db, toValues(userId, rows.slice(0, n))),
  );
  const chunks = chunk([...rows], perInsert);
  const dailyQueries = rows.filter((row) => row.countsTowardActivity).length;
  const requiredQueries =
    dailyQueries +
    chunks.length +
    Math.ceil(rows.length / STAGE_LOOKUP_ROWS_PER_QUERY) +
    AUTO_COMPLETION_QUERY_BUDGET +
    PROGRESS_WRITE_QUERY_HEADROOM;
  let remainingHourlyQueries = D1_MAX_QUERIES_PER_INVOCATION - requiredQueries;

  return chunks.map((rowChunk) => {
    const increments = rowChunk
      .filter((r) => r.countsTowardActivity)
      .flatMap((r) => {
        const daily = buildStudyActivityIncrement(db, userId, r);
        if (remainingHourlyQueries <= 0) return [daily];
        remainingHourlyQueries -= 1;
        return [daily, buildStudyActivityHourIncrement(db, userId, r)];
      });
    return [...increments, buildProgressUpsert(db, toValues(userId, rowChunk))];
  });
}

export async function executeLessonProgressWrites(
  db: Db,
  userId: string,
  rows: readonly NormalizedProgressRow[],
): Promise<void> {
  for (const statements of planLessonProgressWrites(db, userId, rows)) {
    const [first, ...rest] = statements;
    if (first === undefined) continue;
    if (rest.length === 0) await first;
    else await db.batch([first, ...rest]);
  }
}
