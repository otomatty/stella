import type { ProblemResultSource } from "@stella/shared/tasks/problem-steps";
/**
 * スキルツリー / スキルプロフィールの読み出し (Phase 1)。
 *
 * D1 から評価器 (`@stella/shared/skill-map`) の入力を組み立てるところまでを持つ。
 * 判定そのものは純関数側にあり、ここは「どの行がクリア扱いか」の定義だけを担う。
 *
 * **クリアの定義は既存の修了判定に合わせる**: `enrollments.status = 'completed'`
 * (修了証発行 / staff の手動確定でここに入る) **または** 失効していない修了証がある。
 * 片方だけ見ると、自動発行が切られたステージ (講師承認で修了証だけ出る) や、
 * 修了証を revoke したステージで判定が食い違う。
 */

import { and, count, countDistinct, desc, eq, gte, inArray, isNull, max, sql } from "drizzle-orm";
import { READABLE_ENROLLMENT_STATUSES } from "@stella/shared/enrollment/access";
import { findContinuationStageId } from "@stella/shared/skill-map/continuation";
import { evaluateSkillMap, isSelectableVisibility } from "@stella/shared/skill-map/evaluate";
import type { SkillMapStage, SkillMapState } from "@stella/shared/skill-map/evaluate";
import type { FocusCompletion } from "@stella/shared/skill-map/focus";
import { filterIslandStages } from "@stella/shared/skill-map/islands";
import { ARTICLE_XP_DAILY_MAX } from "@stella/shared/articles/article-api";
import { toStudyDate } from "@stella/shared/study/activity";

import type { Db } from "../db/client.js";
import {
  articleProgress,
  articles,
  bookChapterProgress,
  bookChapters,
  books,
  certificates,
  enrollments,
  learnerFocus,
  lessonProgress,
  lessons,
  quizAttempts,
  sections,
  effectiveStageAccess,
  effectiveStageGrants,
  stages,
  studyActivity,
} from "../db/schema.js";
import type { Caller } from "./authz.js";
import { chunk, D1_MAX_BOUND_PARAMS } from "./enrollment-bulk.js";
import { learnerOnly } from "./learner-scope.js";
import {
  isProblemTaskOverviewLesson,
  loadCompletedProblemSteps,
  loadPassedOverviewLessons,
} from "./lesson-progress-write.js";
import { loadUnlockedStageIds } from "./stage-unlocks-data.js";
import { dropOrphanGrantedStages, filterStagesByAudience } from "./stage-audience.js";
import { inIds, notInSubquery } from "./sql-in.js";

/**
 * 「いま進めている星」の候補として見る、直近に進捗が付いたステージの数。
 *
 * 最新 1 件だけ見ると、クリア済みステージの復習を開いた直後に「進行中」がそこへ移る。
 * 少し遡って、まだクリアしていないステージのうち最も新しいものを採る。
 *
 * 数えるのは **レッスン行ではなくステージ** (`group by`)。レッスン行で打ち切ると、
 * 1 つのステージを 30 レッスンぶん進めた受講者では候補が 1 ステージしか出ず、
 * それがクリア済みだったときに「進行中なし」になる。
 */
const ACTIVE_STAGE_CANDIDATES = 30;

/**
 * 壊れた `stages.prerequisites` に立てる番兵。
 *
 * どのステージの slug とも一致しないので、評価器は「決してクリアされない前提」として
 * その星を locked のまま残す。表示名も評価器が伏せる (生の値は受講者に出ない)。
 */
export const INVALID_PREREQUISITE_SENTINEL = "__invalid__";

/**
 * D1 の `stages.prerequisites` (JSON 配列文字列) を slug 配列にする。
 *
 * **壊れていたら「前提なし」ではなく番兵を返して locked 側に倒す。** 前提はハードロック
 * なので、JSON が壊れた行を「前提なし」と読むと、手で書き換えたり途中まで書いた行が
 * 黙って**全員に開く**。開きすぎより閉じすぎの方が直しやすい (誰も進めないので気付く)。
 */
export function parsePrerequisites(raw: string | null): string[] {
  // null / 空文字は「そもそも前提を書いていない」= 入口の星。壊れているのとは別。
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      console.error(
        "[skill-map] stages.prerequisites が JSON 配列ではありません",
        raw.slice(0, 120),
      );
      return [INVALID_PREREQUISITE_SENTINEL];
    }
    return parsed.filter((v): v is string => typeof v === "string" && v.trim() !== "");
  } catch {
    console.error("[skill-map] stages.prerequisites の JSON を読めません", raw.slice(0, 120));
    return [INVALID_PREREQUISITE_SENTINEL];
  }
}

/**
 * 開発モードか (`Env.DEV_MODE`)。ローカル開発専用 — 本番には設定しない。
 *
 * 真なのは **開発者表示を出せる** こと。実際に出すかはリクエストヘッダ
 * (`shouldRevealDevMap`) で、画面の FAB がオンのときだけ島を全配信し霧を明かする。
 * 解放条件はそのまま — 見えるだけで locked の星は開かない。
 */
export function isDevMode(env: { DEV_MODE?: string }): boolean {
  return env.DEV_MODE === "1" || env.DEV_MODE === "true";
}

/**
 * クライアントが開発者表示を要求するヘッダ。値は `"1"` / `"0"`。
 * 本番では `isDevMode` が偽なので、ヘッダを付けても無視する。
 */
export const DEV_MODE_HEADER = "X-Stella-Dev-Mode";
/** 開いたままの旧 Web タブが付ける名前。新ヘッダがあるときはそちらを優先する。 */
export const LEGACY_DEV_MODE_HEADER = "X-Falcon-Dev-Mode";

/**
 * このリクエストで島を全配信し、霧の星も名前を明かしていいか。
 *
 * env オフ → 常に否。env オン + ヘッダ `"0"` / `"false"` → 否 (FAB オフ)。
 * env オン + ヘッダ未指定は真 — 以前は env だけで出していた互換。
 */
export function shouldRevealDevMap(
  env: { DEV_MODE?: string },
  header: string | undefined,
): boolean {
  if (!isDevMode(env)) return false;
  if (header === "0" || header === "false") return false;
  return true;
}

/**
 * クライアントが「視界の段を 4 つとも扱える」と申告する **クエリ引数**。値は段の版。
 *
 * ## なぜ版を切るか
 *
 * `visibility` に `edge` / `hidden` を足したのは **wire の後方非互換な変更**で、
 * それを知らない画面は `fog` 以外を普通の星として描く (旧 `describeStar()` は
 * `visibility === "fog"` のときだけ操作を隠す)。デプロイは `deploy:api` →
 * `deploy:web` の順で、しかも**開いたままのタブは古い bundle のまま**なので、
 * 「新 API + 旧画面」は必ず起きる。そのとき線だけのはずの幽霊ノードが
 * 「？？？」のロック星として描かれてしまう。
 *
 * そこで申告の無いクライアントには **幽霊ノードを配らない** (`full` / `fog` だけ)。
 * 旧画面は今までどおり名前のある星だけを描き、失敗する導線も出ない。段を増やした
 * ことを知っている画面だけが 4 段ぶんを受け取る。
 *
 * ## ヘッダではなくクエリ引数にする理由
 *
 * 独自ヘッダは **サーバ側の CORS 許可リストに載っていないとプリフライトで弾かれる**
 * (= その API 呼び出しが丸ごと失敗する)。API をロールバックしたときのように
 * 「新しい画面 + 古い API」になると、古い API はこのヘッダを知らないので、
 * 意図した緩やかな縮退どころか **全ての API 呼び出しが落ちる**。
 * クエリ引数なら CORS の対象外で、知らないサーバは黙って無視する。
 *
 * 画面が全部入れ替わったら、この引数ごと落としてよい (移行用の足場)。
 * `tiers=3` は DevOps 島を島として描ける画面 (旧 bundle は本土の扇に混ぜてしまう)。
 * `tiers=4` は Anthropic認定資格の島も島として描ける画面。
 * `tiers=5` は Python の島も島として描ける画面。
 * `tiers=6` は退役した C# の島に割り当てた版。
 * `tiers=7` は開発ラボG の島も島として描ける画面。
 * `tiers=8` は SQL実践も独立したコースとして描ける画面。
 */
export const SKILL_MAP_TIERS_PARAM = "tiers";

/** 幽霊ノード (`edge`) を配ってよい版。 */
const SKILL_MAP_TIERS_WITH_EDGE = 2;

/** そのリクエストの画面が幽霊ノードを描けるか (申告が無ければ否 = 配らない)。 */
export function acceptsGhostStars(declared: string | undefined): boolean {
  const version = Number.parseInt(declared ?? "", 10);
  return Number.isFinite(version) && version >= SKILL_MAP_TIERS_WITH_EDGE;
}

/** Hono コンテキストから開発者表示フラグを読む。 */
export function wantsDevReveal(c: {
  env: { DEV_MODE?: string };
  req: { header: (name: string) => string | undefined };
}): boolean {
  return shouldRevealDevMap(
    c.env,
    c.req.header(DEV_MODE_HEADER) ?? c.req.header(LEGACY_DEV_MODE_HEADER),
  );
}

/** `loadSkillMapSource` の読み方の調整。 */
export interface SkillMapLoadOptions {
  /** 島の表示条件を無視して全ステージを返す (開発モード)。 */
  showAllIslands?: boolean;
  /** 購入・自動公開の可否を調べるときに、候補を 1 つだけ仮に加える。 */
  additionalStageId?: string;
}

export interface SkillMapSource {
  stages: SkillMapStage[];
  /** 通常のホームの道から分ける、本人に割り当てられた Extra。 */
  guidedStageIds?: Set<string>;
  clearedStageIds: Set<string>;
  activeStageId?: string;
  /**
   * `activeStageId` の出どころ。`chosen` = 受講者が選んだ (learner_focus)、
   * `derived` = 選んでいた星の続き、または直近の進捗から導出。
   */
  activeStageSource?: "chosen" | "derived";
  /** 選んでいた星をクリアしたあと、まだ受講登録がない続き。ホームで開始を案内する。 */
  continuationStageId?: string;
  /** 受講登録があるステージ (道の上で「始められる星」を描き分けるのに使う)。 */
  enrolledStageIds?: Set<string>;
  /**
   * 廃止前の腕試しで開いた星。前提が未充足でも `unlocked` になり、
   * 視界の起点にもなる (評価器の `unlockedStageIds`)。
   *
   * **クリアではない** — この星を前提に持つ次の星は開かない。
   */
  unlockedStageIds?: Set<string>;
}

/** 呼び出し学習者ぶんの評価器入力を D1 から組み立てる。 */
export async function loadSkillMapSource(
  db: Db,
  caller: Caller,
  opts?: SkillMapLoadOptions,
): Promise<SkillMapSource> {
  const [{ stagesFor, ...source }, enrolledStageIds] = await Promise.all([
    loadSkillMapInputs(db, caller),
    loadEnrolledStageIds(db, caller),
  ]);
  const { clearedStageIds, unlockedStageIds } = source;
  const mapStages = stagesFor(opts);

  const active = await resolveActiveStage(
    db,
    caller,
    mapStages,
    clearedStageIds,
    enrolledStageIds,
    unlockedStageIds,
  );

  return {
    stages: mapStages,
    ...source,
    enrolledStageIds,
    ...(active.stageId ? { activeStageId: active.stageId, activeStageSource: active.source } : {}),
    ...(active.continuationStageId ? { continuationStageId: active.continuationStageId } : {}),
  };
}

/** 同じ学習状況で候補を 1 つずつ加えて評価できるよう、D1 の入力をまとめて読む。 */
export async function loadSkillMapInputs(db: Db, caller: Caller) {
  const [stageRows, accessRows, clearedStageIds, unlockedStageIds] = await Promise.all([
    db
      .select({
        id: stages.id,
        slug: stages.slug,
        title: stages.title,
        category: stages.category,
        prerequisites: stages.prerequisites,
        parent: stages.parent,
        canDo: stages.canDo,
        theme: stages.theme,
        iconPath: stages.iconPath,
        audience: stages.audience,
      })
      .from(stages)
      .where(eq(stages.status, "published")),

    // 公開外の Extra に受講登録が残っていても、通常の道の集約には混ぜない。
    db
      .select({ stageId: effectiveStageAccess.stageId, source: effectiveStageAccess.source })
      .from(effectiveStageAccess)
      .innerJoin(stages, eq(stages.id, effectiveStageAccess.stageId))
      .where(and(eq(effectiveStageAccess.profileId, caller.id), eq(stages.audience, "granted"))),
    loadClearedStageIds(db, caller),
    loadUnlockedStageIds(db, caller),
  ]);
  const accessibleStageIds = new Set(accessRows.map((row) => row.stageId));
  const guidedStageIds = new Set(
    accessRows
      .filter((row) => row.source === "grant" || row.source === "group")
      .map((row) => row.stageId),
  );

  function stagesFor(opts?: SkillMapLoadOptions): SkillMapStage[] {
    const stageIds = opts?.additionalStageId
      ? new Set(accessibleStageIds).add(opts.additionalStageId)
      : accessibleStageIds;
    const audienceRows = filterStagesByAudience(stageRows, stageIds);
    // 島 (資格 / Python / DevOps / 案件 / 開発ラボG) は表示条件を満たすまで存在ごと返さない。ここ (評価器入力の
    // 組み立て口) で落とすので、スキルマップと開始の両 API は
    // 同じ星を同じ条件で伏せる — 経路ごとに緩みが生まれない。
    // 開発モード (`showAllIslands`) だけは素通しにして、島の中身を作りながら確かめられるようにする。
    const islandRows = opts?.showAllIslands
      ? audienceRows
      : filterIslandStages(audienceRows, clearedStageIds);
    const visibleRows = dropOrphanGrantedStages(islandRows);

    return visibleRows.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      category: row.category ?? "",
      prerequisites: parsePrerequisites(row.prerequisites),
      ...(row.parent ? { parent: row.parent } : {}),
      ...(row.canDo ? { canDo: row.canDo } : {}),
      ...(row.theme ? { theme: row.theme } : {}),
      ...(row.iconPath ? { iconPath: row.iconPath } : {}),
      ...(row.audience === "granted" ? { audience: "granted" as const } : {}),
    }));
  }

  return { stagesFor, guidedStageIds, clearedStageIds, unlockedStageIds };
}

/**
 * 講師・管理者のステージ管理盤面が読む行。
 *
 * 公開状態 (`draft` / `published` / `archived`) では絞らない。霧・島の表示条件・
 * Extra の割当でも絞らない — それらは受講者の `/mine` の仕事で、管理画面は
 * 全部を 1 つの盤面で見る。退役ステージを落とすのはルート側 (`RETIRED_STAGES`)。
 * ここは D1 の行に、割当件数と受講件数を添えて返す。
 */
export interface StaffSkillMapStageRow {
  id: string;
  tenantId: string;
  slug: string;
  title: string;
  category: string | null;
  prerequisites: string | null;
  parent: string | null;
  canDo: string | null;
  theme: string | null;
  iconPath: string | null;
  audience: "catalog" | "granted";
  status: "draft" | "published" | "archived";
  /** 実効の割り当てがある人数。catalog でも数えたまま返し、0 にするのはルート。 */
  grantedCount: number;
  /** `enrollments` の件数。 */
  enrolledCount: number;
}

export async function loadStaffSkillMapRows(db: Db): Promise<StaffSkillMapStageRow[]> {
  const stageRows = await db
    .select({
      id: stages.id,
      tenantId: stages.tenantId,
      slug: stages.slug,
      title: stages.title,
      category: stages.category,
      prerequisites: stages.prerequisites,
      parent: stages.parent,
      canDo: stages.canDo,
      theme: stages.theme,
      iconPath: stages.iconPath,
      audience: stages.audience,
      status: stages.status,
    })
    .from(stages);

  const grantRows = await db
    .select({
      stageId: effectiveStageGrants.stageId,
      n: countDistinct(effectiveStageGrants.profileId),
    })
    .from(effectiveStageGrants)
    .groupBy(effectiveStageGrants.stageId);

  const enrollmentRows = await db
    .select({ stageId: enrollments.stageId, n: count() })
    .from(enrollments)
    .where(learnerOnly(enrollments.userId))
    .groupBy(enrollments.stageId);

  const grants = new Map(grantRows.map((row) => [row.stageId, Number(row.n ?? 0)]));
  const enrolled = new Map(enrollmentRows.map((row) => [row.stageId, Number(row.n ?? 0)]));

  return stageRows.map((row) => ({
    ...row,
    grantedCount: grants.get(row.id) ?? 0,
    enrolledCount: enrolled.get(row.id) ?? 0,
  }));
}

/**
 * 「進行中」に据えてよい星 (視界が `full` のもの) を、**active を注入する前の地図**で数える。
 *
 * `active` の星は評価器で無条件に距離 0 の起点になる。つまり保存済みのフォーカスや
 * 進捗由来のフォーカスをそのまま注入すると、**その星と隣が問答無用で `full` に昇格**し、
 * slug・到達説明・解放条件まで返る。書き込み側 (`PUT /api/skill-map/active-stage`) は
 * 霧より先の星を断るのに、読み出し側だけがそれを迂回できてしまう。
 *
 * 迂回は絵空事ではない: 視界の段を変える前は 2 歩先の星もフォーカスに保存できたので、
 * **その頃の `learner_focus` 行がそのまま残っている**。新しい規則では `fog` になる星を、
 * 古い行が `full` へ昇格させ続ける。
 *
 * そこで active を空にした地図を必要になった時点で 1 度だけ作る。続きの候補には、
 * 視界に加えて解放済みかも同じ地図で確かめる。
 */
export function selectableActiveStages(
  mapStages: SkillMapStage[],
  clearedStageIds: Set<string>,
  unlockedStageIds: Set<string>,
  enrolledStageIds?: Set<string>,
): (stageId: string, requiredState?: SkillMapState) => boolean {
  let base: ReturnType<typeof evaluateSkillMap> | undefined;
  return (stageId, requiredState) => {
    base ??= evaluateSkillMap({
      stages: mapStages,
      clearedStageIds,
      ...(enrolledStageIds ? { enrolledStageIds } : {}),
      ...(unlockedStageIds.size > 0 ? { unlockedStageIds } : {}),
    });
    return (
      isSelectableVisibility(base.visibility.get(stageId) ?? "hidden") &&
      (requiredState === undefined || base.states.get(stageId) === requiredState)
    );
  };
}

/**
 * 「今すぐ中身を開ける」受講登録があるステージ id。
 *
 * ステータスの絞り込みはリポジトリ既存の規約 `READABLE_ENROLLMENT_STATUSES`
 * (active / completed) に合わせる。`expired` を混ぜると、期限切れで教材を開けない
 * 星が道の上で「始められる星」になり、フォーカスやキューが**開けないレッスン**を
 * 指してしまう (一覧には出るが開くと 404、の不一致そのもの)。本人の登録だけを読む。
 */
export async function loadEnrolledStageIds(db: Db, caller: Caller): Promise<Set<string>> {
  const rows = await db
    .select({ stageId: enrollments.stageId })
    .from(enrollments)
    .where(
      and(
        eq(enrollments.userId, caller.id),
        inArray(enrollments.status, [...READABLE_ENROLLMENT_STATUSES]),
      ),
    );
  return new Set(rows.map((row) => row.stageId));
}

/**
 * 保存済みフォーカスの「読める登録があり、まだクリアしていない」判定。
 *
 * 登録が期限切れになると、教材 API では読めなくなる。
 * **視界の判定はここには無い** — 星の集合が要るので `selectableActiveStages` が担い、
 * `resolveActiveStage` が両方を AND で使う。
 */
export function isUsableFocus(
  chosen: string | undefined,
  clearedStageIds: Set<string>,
  enrolledStageIds: Set<string>,
): chosen is string {
  if (!chosen) return false;
  // クリア済みの星に張り付かない (次へ進んだあとも「続きから」と言い続けるため)。
  if (clearedStageIds.has(chosen)) return false;
  // 読める受講登録が無くなった星も採らない (staff が期限切れ / 削除にしたあと)。
  return enrolledStageIds.has(chosen);
}

/**
 * 「いま進めている星」を決める。**受講者が選んだ値が最優先**。
 *
 * 保存済みのフォーカス (`learner_focus`) を採るが、そのステージを既にクリアして
 * いたら導出へ落とす — クリアした星に張り付いたままだと、次の星へ進んだあとも
 * ホームが古い星を「続きから」と言い続けるため。明示的に null を保存している
 * (フォーカスを外した) 場合も導出に戻す。
 *
 * **いま読める受講登録が無いフォーカスは採らない。** 保存したあとに staff が登録を
 * 期限切れ / 削除にすると `learner_focus` の行だけが残る。それを `active` として
 * 返すと、教材 API では読めないステージがスキルマップで「進行中」と表示される。
 *
 * 選んでいたフォーカスをクリアしたら、同じコースで線のつながる続きが 1 つに決まる
 * ときはそれを優先する。受講済みなら現在地にし、未受講なら `continuationStageId`
 * で案内する。通常の導出は Extra を外すが、続きは本人が前の星を選んでいたので Extra でもよい。
 */
async function resolveActiveStage(
  db: Db,
  caller: Caller,
  mapStages: SkillMapStage[],
  clearedStageIds: Set<string>,
  enrolledStageIds: Set<string>,
  unlockedStageIds: Set<string>,
): Promise<{ stageId?: string; source: "chosen" | "derived"; continuationStageId?: string }> {
  const isSelectable = selectableActiveStages(
    mapStages,
    clearedStageIds,
    unlockedStageIds,
    enrolledStageIds,
  );
  const chosen = await loadFocusStageId(db, caller);
  if (isUsableFocus(chosen, clearedStageIds, enrolledStageIds) && isSelectable(chosen)) {
    return { stageId: chosen, source: "chosen" };
  }
  const continuationStageId = chosen
    ? findContinuationStageId(mapStages, chosen, clearedStageIds, (id) =>
        isSelectable(id, "unlocked"),
      )
    : undefined;
  if (continuationStageId && enrolledStageIds.has(continuationStageId)) {
    return { stageId: continuationStageId, source: "derived" };
  }
  // 視界の判定は候補を走査しながら掛ける — 先頭 1 件で打ち切ると、据えてよい古い星が
  // あっても「進行中なし」になる (`pickActiveStageId` の JSDoc)。
  const derived = await findActiveStageId(db, caller, clearedStageIds, isSelectable);
  return {
    ...(derived !== undefined ? { stageId: derived } : {}),
    ...(continuationStageId !== undefined ? { continuationStageId } : {}),
    source: "derived",
  };
}

/** 保存済みのフォーカス (未設定 / 明示的な null なら undefined)。 */
export async function loadFocusStageId(db: Db, caller: Caller): Promise<string | undefined> {
  const rows = await db
    .select({ activeStageId: learnerFocus.activeStageId })
    .from(learnerFocus)
    .where(eq(learnerFocus.userId, caller.id))
    .limit(1);
  return rows[0]?.activeStageId ?? undefined;
}

/**
 * フォーカスを保存する (`null` = 外す)。
 *
 * 行は 1 人 1 行なので upsert。衝突したときは進行中の星と更新時刻だけを書き直す。
 */
export async function saveFocusStageId(
  db: Db,
  caller: Caller,
  stageId: string | null,
): Promise<void> {
  await db
    .insert(learnerFocus)
    .values({
      userId: caller.id,
      activeStageId: stageId,
      updatedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: learnerFocus.userId,
      set: { activeStageId: stageId, updatedAt: new Date() },
    });
}

/**
 * 集中ボーナスの材料 — 完了したレッスンの「日付 × ステージ」。
 *
 * `lesson_progress` は行の最終状態しか持たないので、完了日は `updated_at` を
 * アプリ基準 TZ の日付に落として代用する (`@stella/shared/skill-map/focus` の
 * JSDoc に仕様として書いてある近似)。
 */
export async function loadFocusCompletions(
  db: Db,
  caller: Caller,
  fromMs: number,
): Promise<FocusCompletion[]> {
  const rows = await db
    .select({ stageId: sections.stageId, updatedAt: lessonProgress.updatedAt })
    .from(lessonProgress)
    .innerJoin(lessons, eq(lessons.id, lessonProgress.lessonId))
    .innerJoin(sections, eq(sections.id, lessons.sectionId))
    .where(
      and(
        eq(lessonProgress.userId, caller.id),
        eq(lessonProgress.completed, true),
        isNull(lessons.problemId),
        gte(lessonProgress.updatedAt, new Date(fromMs)),
        sql`not ${isProblemTaskOverviewLesson(sql`lessons.id`)}`,
      ),
    );
  const completions: FocusCompletion[] = rows.map((row) => ({
    stageId: row.stageId,
    date: toStudyDate(row.updatedAt),
  }));
  // 問題のレッスンは lesson_progress の写しを使わず、提出の日時を完了日にする。
  const steps = await loadCompletedProblemSteps(db, [caller.id], undefined, undefined, {
    excludeLegacyPass: true,
  });
  const stageByLesson = new Map<string, string>();
  for (const part of chunk(
    [...new Set(steps.map((step) => step.lessonId))],
    D1_MAX_BOUND_PARAMS - 5,
  )) {
    const stagesOfLessons = await db
      .select({ lessonId: lessons.id, stageId: sections.stageId })
      .from(lessons)
      .innerJoin(sections, eq(sections.id, lessons.sectionId))
      .where(inIds(lessons.id, part));
    for (const row of stagesOfLessons) stageByLesson.set(row.lessonId, row.stageId);
  }
  for (const step of steps) {
    if (step.updatedAt < fromMs) continue;
    const stageId = stageByLesson.get(step.lessonId);
    if (!stageId) continue;
    completions.push({ stageId, date: toStudyDate(step.updatedAt) });
  }
  const passedOverviews = await loadPassedOverviewLessons(db, [caller.id], undefined, {
    forActivity: true,
  });
  for (const row of passedOverviews) {
    if (row.updatedAt < fromMs) continue;
    completions.push({ stageId: row.stageId, date: toStudyDate(row.updatedAt) });
  }
  return completions;
}

/**
 * 受講者 id を `inArray` で引くときの 1 クエリあたりの件数。
 * status / revoked のぶんを上限から引く。
 */
const CLEARED_USER_IDS_PER_QUERY = D1_MAX_BOUND_PARAMS - 10;

/**
 * 修了扱いのステージ id を受講者ごとにまとめて引く (登録の completed ∪ 有効な修了証)。
 * `loadClearedStageIds` と同じ条件。渡した id は結果に必ずあり、クリアが無ければ空集合。
 * 空の配列では問い合わせない。受講者を分けて引き、結果をまとめる。
 */
export async function loadClearedStageIdsByUser(
  db: Db,
  userIds: readonly string[],
): Promise<Map<string, Set<string>>> {
  const ids = [...new Set(userIds)];
  const cleared = new Map<string, Set<string>>(ids.map((id) => [id, new Set()]));
  if (ids.length === 0) return cleared;

  const chunks = await Promise.all(
    chunk(ids, CLEARED_USER_IDS_PER_QUERY).map(async (part) => {
      const [completed, certified] = await Promise.all([
        db
          .select({ userId: enrollments.userId, stageId: enrollments.stageId })
          .from(enrollments)
          .where(and(inIds(enrollments.userId, part), eq(enrollments.status, "completed"))),
        db
          .select({ userId: certificates.userId, stageId: certificates.stageId })
          .from(certificates)
          .where(and(inIds(certificates.userId, part), eq(certificates.revoked, false))),
      ]);
      return [...completed, ...certified];
    }),
  );
  for (const row of chunks.flat()) {
    const set = cleared.get(row.userId) ?? new Set<string>();
    set.add(row.stageId);
    cleared.set(row.userId, set);
  }
  return cleared;
}

/** 修了扱いのステージ id (登録の completed ∪ 有効な修了証)。 */
export async function loadClearedStageIds(db: Db, caller: Caller): Promise<Set<string>> {
  const byUser = await loadClearedStageIdsByUser(db, [caller.id]);
  return byUser.get(caller.id) ?? new Set();
}

/**
 * 「いま進めている星」= 直近に進捗が付いた、まだクリアしていないステージ。
 *
 * 受講登録の順番ではなく実際の進捗で決める。割当は staff がまとめて作るので、
 * 登録日から選ぶと「触ってもいない星が進行中」になる。
 *
 * ステージ単位に畳んでから (`group by`) 最終更新の新しい順に採る。レッスン行のまま
 * 上位 N 件で打ち切ると、進捗の多い 1 ステージだけで N 件が埋まり、他のステージが
 * 候補から落ちる (クリア済みステージを復習していると「進行中なし」になる)。
 */
async function findActiveStageId(
  db: Db,
  caller: Caller,
  clearedStageIds: Set<string>,
  /** 視界の規則で「進行中」に据えてよい星か (`selectableActiveStages`)。 */
  isSelectable: (stageId: string) => boolean,
): Promise<string | undefined> {
  const lastAt = max(lessonProgress.updatedAt);
  const rows = await db
    .select({ stageId: sections.stageId, lastAt })
    .from(lessonProgress)
    .innerJoin(lessons, eq(lessons.id, lessonProgress.lessonId))
    .innerJoin(sections, eq(sections.id, lessons.sectionId))
    .where(
      and(
        eq(lessonProgress.userId, caller.id),
        notInSubquery(
          sections.stageId,
          db
            .select({ id: effectiveStageGrants.stageId })
            .from(effectiveStageGrants)
            .innerJoin(stages, eq(stages.id, effectiveStageGrants.stageId))
            .where(
              and(eq(effectiveStageGrants.profileId, caller.id), eq(stages.audience, "granted")),
            ),
        ),
      ),
    )
    .groupBy(sections.stageId)
    .orderBy(desc(lastAt))
    .limit(ACTIVE_STAGE_CANDIDATES);
  return pickActiveStageId(
    rows.map((row) => row.stageId),
    clearedStageIds,
    isSelectable,
  );
}

/**
 * 進捗の新しい順に並んだ候補から、「進行中」に据えてよい最初の星を選ぶ。
 *
 * **弾いた候補で打ち切らない。** 先頭がクリア済み / 視界の外だったからといって
 * 「進行中なし」に倒すと、その受講者が持っている**もう少し古い、据えてよい星**まで
 * 一緒に落ちて、ホームの「続きから」も集中ボーナスも消える。上の
 * `ACTIVE_STAGE_CANDIDATES` 件を数えている意味がなくなる。
 */
export function pickActiveStageId(
  candidates: readonly string[],
  clearedStageIds: Set<string>,
  isSelectable: (stageId: string) => boolean,
): string | undefined {
  return candidates.find((stageId) => !clearedStageIds.has(stageId) && isSelectable(stageId));
}

export interface SkillProfileCounts {
  completedLessons: number;
  passedQuizzes: number;
  clearedStages: number;
  /** 合格した本の章と記事のクイズの数。 */
  passedReadingQuizzes: number;
  /** 全章に合格した本の数。 */
  completedBooks: number;
}

const NO_SKILL_PROFILE_COUNTS: SkillProfileCounts = {
  completedLessons: 0,
  passedQuizzes: 0,
  clearedStages: 0,
  passedReadingQuizzes: 0,
  completedBooks: 0,
};

/** XP の材料 (完了レッスン数 / 合格クイズ数 / クリアステージ数)。 */
export async function loadSkillProfileCountsByUser(
  db: Db,
  userIds: readonly string[],
  completedProblemSteps?: readonly {
    userId: string;
    lessonId: string;
    source?: ProblemResultSource;
  }[],
): Promise<Map<string, SkillProfileCounts>> {
  const ids = [...new Set(userIds)];
  const byUser = new Map<string, SkillProfileCounts>(
    ids.map((id) => [id, { ...NO_SKILL_PROFILE_COUNTS }]),
  );
  if (ids.length === 0) return byUser;

  const [problemSteps, passedOverviews, clearedByUser] = await Promise.all([
    completedProblemSteps ??
      loadCompletedProblemSteps(db, ids, undefined, undefined, { excludeLegacyPass: true }),
    loadPassedOverviewLessons(db, ids, undefined, { forActivity: true }),
    loadClearedStageIdsByUser(db, ids),
  ]);
  for (const [id, counts] of byUser) counts.clearedStages = clearedByUser.get(id)?.size ?? 0;

  // 問題のレッスンは提出が正本。通常レッスンの集計では写しを除く。
  const problemLessons = new Map<string, Set<string>>();
  for (const step of problemSteps) {
    if (step.source === "legacy-pass") continue;
    const lessons = problemLessons.get(step.userId) ?? new Set<string>();
    lessons.add(step.lessonId);
    problemLessons.set(step.userId, lessons);
  }
  for (const [id, lessons] of problemLessons) {
    const entry = byUser.get(id);
    if (entry) entry.completedLessons += lessons.size;
  }
  for (const overview of passedOverviews) {
    const entry = byUser.get(overview.userId);
    if (entry) entry.completedLessons++;
  }

  for (const users of chunk(ids, CLEARED_USER_IDS_PER_QUERY)) {
    // 本の章・記事の合格は、本の利用設定がオフになっても過去の分を数える。
    const [lessonRows, quizRows, readingRows] = await Promise.all([
      db
        .select({ userId: lessonProgress.userId, n: count() })
        .from(lessonProgress)
        .leftJoin(lessons, eq(lessons.id, lessonProgress.lessonId))
        .where(
          and(
            inIds(lessonProgress.userId, users),
            eq(lessonProgress.completed, true),
            isNull(lessons.problemId),
            sql`not ${isProblemTaskOverviewLesson(sql`lesson_progress.lesson_id`)}`,
          ),
        )
        .groupBy(lessonProgress.userId),
      db
        .select({ userId: quizAttempts.userId, n: countDistinct(quizAttempts.quizId) })
        .from(quizAttempts)
        .where(and(inIds(quizAttempts.userId, users), eq(quizAttempts.passed, true)))
        .groupBy(quizAttempts.userId),
      // 本の章・記事の合格と読了した本は、問い合わせを増やさないよう 1 文にまとめる。
      // 読了は、章が 1 つ以上あり、全章に合格した本。
      db.all<{ kind: "chapter" | "article" | "book"; user_id: string; n: number }>(sql`
        select 'chapter' as kind, user_id, count(*) as n from ${bookChapterProgress}
        where ${inIds(bookChapterProgress.userId, users)} and passed_at is not null
        group by user_id
        union all
        select 'article', user_id, sum(min(n, ${ARTICLE_XP_DAILY_MAX})) from (
          select p.user_id as user_id, count(*) as n from ${articleProgress} p
          join ${articles} a on a.id = p.article_id
          where ${inIds(sql`p.user_id`, users)} and p.passed_at is not null
            and (a.author_id is null or a.author_id <> p.user_id)
          group by p.user_id, date(p.passed_at / 1000 + 9 * 3600, 'unixepoch')
        )
        group by user_id
        union all
        select 'book', b.owner_id, count(*) from ${books} b
        where ${inIds(sql`b.owner_id`, users)}
          and exists (select 1 from ${bookChapters} c where c.book_id = b.id)
          and not exists (
            select 1 from ${bookChapters} c
            left join ${bookChapterProgress} p on p.chapter_id = c.id and p.user_id = b.owner_id
            where c.book_id = b.id and p.passed_at is null
          )
        group by b.owner_id
      `),
    ]);
    for (const row of readingRows) {
      const entry = byUser.get(row.user_id);
      if (!entry) continue;
      if (row.kind === "book") entry.completedBooks = row.n;
      else entry.passedReadingQuizzes += row.n;
    }
    for (const row of lessonRows) {
      const entry = byUser.get(row.userId);
      if (entry) entry.completedLessons += row.n;
    }
    for (const row of quizRows) {
      const entry = byUser.get(row.userId);
      if (entry) entry.passedQuizzes = row.n;
    }
  }
  return byUser;
}

export async function loadSkillProfileCounts(db: Db, caller: Caller): Promise<SkillProfileCounts> {
  const byUser = await loadSkillProfileCountsByUser(db, [caller.id]);
  return byUser.get(caller.id) ?? { ...NO_SKILL_PROFILE_COUNTS };
}

/** ストリーク要約のための日別ログ (既存の `/api/study-activity/mine` と同じ読み方)。 */
export async function loadStudyDays(
  db: Db,
  caller: Caller,
  from: string,
): Promise<{ date: string; watched_sec: number; completed_lessons: number }[]> {
  const rows = await db
    .select({
      date: studyActivity.date,
      watchedSec: studyActivity.watchedSec,
      completedLessons: studyActivity.completedLessons,
    })
    .from(studyActivity)
    .where(and(eq(studyActivity.userId, caller.id), gte(studyActivity.date, from)));
  return rows.map((row) => ({
    date: row.date,
    watched_sec: row.watchedSec,
    completed_lessons: row.completedLessons,
  }));
}
