/**
 * スキルツリーのカタログ掲載範囲 (`stages.audience` + `effective_stage_access`)。
 *
 * `catalog` = 全受講者のカタログ候補。`granted` = 閲覧権限がある受講者だけ。
 * 評価器の前でフィルタする — DEV_MODE でも閲覧権限のない専用星は出さない。
 */

import { and, eq, inArray } from "drizzle-orm";
import { RETIRED_STAGES } from "@stella/shared/curriculum/retired-stages";
import { READABLE_ENROLLMENT_STATUSES } from "@stella/shared/enrollment/access";
import { isIslandWithoutRequirements } from "@stella/shared/skill-map/islands";

import type { Db } from "../db/client.js";
import { enrollments, effectiveStageAccess, stages } from "../db/schema.js";

const retiredStageKeys = new Set(RETIRED_STAGES.map((row) => `${row.tenantId}\0${row.slug}`));

export function isRetiredStage({ tenantId, slug }: { tenantId: string; slug: string }): boolean {
  return retiredStageKeys.has(`${tenantId}\0${slug}`);
}

export type StageAudience = "catalog" | "granted";

export function isCatalogAudience(audience: string | null | undefined): boolean {
  return audience !== "granted";
}

export function parentSlugFromRow(row: AudienceStageRow): string | undefined {
  const explicit = row.parent?.trim();
  if (explicit) return explicit;
  if (!row.prerequisites) return undefined;
  try {
    const parsed: unknown = JSON.parse(row.prerequisites);
    if (Array.isArray(parsed)) {
      const first = parsed.find((v): v is string => typeof v === "string" && v.trim() !== "");
      return first?.trim();
    }
  } catch {
    return undefined;
  }
  return undefined;
}

/** 表示条件のない島では、前提のない星の親はツリー上の配置だけに使う。 */
export function hasNoIslandPrerequisites(row: {
  category?: string | null;
  prerequisites: string | null;
}): boolean {
  return (
    isIslandWithoutRequirements(row.category) &&
    (!row.prerequisites || /^[ \t\r\n]*\[[ \t\r\n]*\][ \t\r\n]*$/.test(row.prerequisites))
  );
}

/** caller に閲覧権限のある `audience = granted` ステージ id。 */
export async function loadGrantedStageIds(db: Db, profileId: string): Promise<Set<string>> {
  const rows = await db
    .select({ stageId: effectiveStageAccess.stageId })
    .from(effectiveStageAccess)
    .where(eq(effectiveStageAccess.profileId, profileId));
  return new Set(rows.map((r) => r.stageId));
}

/**
 * 受講者が専用星のメタデータ (題名・修了条件など) を見てよいか。
 * 閲覧権限がある、または読める enrollment があるときだけ true。
 * staff は呼び出し側でこの判定をスキップする。
 */
export function isGrantedStageVisibleToLearner(
  hasGrant: boolean,
  hasReadableEnrollment: boolean,
): boolean {
  return hasGrant || hasReadableEnrollment;
}

export async function learnerCanSeeGrantedStage(
  db: Db,
  userId: string,
  stageId: string,
): Promise<boolean> {
  const accessRows = await db
    .select({ stageId: effectiveStageAccess.stageId })
    .from(effectiveStageAccess)
    .where(
      and(eq(effectiveStageAccess.profileId, userId), eq(effectiveStageAccess.stageId, stageId)),
    )
    .limit(1);
  if (accessRows[0]) return true;
  const enrolled = await db
    .select({ id: enrollments.id })
    .from(enrollments)
    .where(
      and(
        eq(enrollments.userId, userId),
        eq(enrollments.stageId, stageId),
        inArray(enrollments.status, [...READABLE_ENROLLMENT_STATUSES]),
      ),
    )
    .limit(1);
  return isGrantedStageVisibleToLearner(false, enrolled.length > 0);
}

export interface AudienceStageRow {
  id: string;
  slug: string;
  audience: string | null;
  prerequisites: string | null;
  parent: string | null;
}

/**
 * `audience = granted` は閲覧権限がある行だけ残す。`catalog` は従来どおり全員。
 */
export function filterStagesByAudience<T extends AudienceStageRow>(
  rows: T[],
  accessibleStageIds: Set<string>,
): T[] {
  return rows.filter((row) => {
    if (isCatalogAudience(row.audience)) return true;
    return accessibleStageIds.has(row.id);
  });
}

/**
 * 親 slug が残った行に無い granted 星を落とす (島フィルタ後の孤児)。
 * 表示条件の無い島の前提なしの星は根として残す。
 * granted どうしの多段の鎖では、直接の親が同じ処理で落ちた子も残さない。
 * 落とすものが無くなるまで繰り返す。catalog は常に残す。
 */
export function dropOrphanGrantedStages<T extends AudienceStageRow & { category?: string | null }>(
  rows: T[],
): T[] {
  let current = rows;
  for (;;) {
    const slugSet = new Set(current.map((row) => row.slug));
    const next = current.filter((row) => {
      if (isCatalogAudience(row.audience)) return true;
      if (hasNoIslandPrerequisites(row)) return true;
      const parent = parentSlugFromRow(row);
      return parent !== undefined && slugSet.has(parent);
    });
    if (next.length === current.length) return next;
    current = next;
  }
}

/** staff 一覧用: 公開済みの granted ステージ。 */
export async function loadGrantedStages(
  db: Db,
): Promise<{ id: string; slug: string; title: string; category: string | null }[]> {
  return db
    .select({
      id: stages.id,
      slug: stages.slug,
      title: stages.title,
      category: stages.category,
    })
    .from(stages)
    .where(and(eq(stages.status, "published"), eq(stages.audience, "granted")));
}
