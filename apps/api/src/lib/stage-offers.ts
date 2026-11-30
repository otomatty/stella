import { and, eq, exists, not, sql } from "drizzle-orm";
import type {
  AdminStageOffersResponse,
  StageOffersMineResponse,
  StagePurchaseResponse,
} from "@stella/shared/points";
import { evaluateSkillMap } from "@stella/shared/skill-map/evaluate";

import type { Db } from "../db/client.js";
import { monitorD1Binds } from "../db/monitor-d1-binds.js";
import {
  effectiveStageAccess,
  pointAccounts,
  pointLedger,
  stageEntitlements,
  stageOffers,
  stages,
} from "../db/schema.js";
import { ApiError, type Caller, canStudyAsLearner } from "./authz.js";
import { learnerOnly } from "./learner-scope.js";
import { loadSkillMapInputs } from "./skill-map-data.js";
import { isRetiredStage } from "./stage-audience.js";

type OfferMode = (typeof stageOffers.$inferSelect)["mode"];

function accessExists(db: Db, profileId: string) {
  return exists(
    db
      .select({ stageId: effectiveStageAccess.stageId })
      .from(effectiveStageAccess)
      .where(
        and(
          eq(effectiveStageAccess.stageId, stages.id),
          eq(effectiveStageAccess.profileId, profileId),
        ),
      ),
  );
}

async function loadEligibleOffers(db: Db, caller: Caller, mode: OfferMode) {
  const rows = await db
    .select({
      stage_id: stages.id,
      tenantId: stages.tenantId,
      slug: stages.slug,
      title: stages.title,
      category: stages.category,
      can_do: stages.canDo,
      color: stages.color,
      thumbnail_path: stages.thumbnailPath,
      price: stageOffers.price,
    })
    .from(stageOffers)
    .innerJoin(stages, eq(stages.id, stageOffers.stageId))
    .where(
      and(
        eq(stageOffers.mode, mode),
        eq(stages.status, "published"),
        eq(stages.audience, "granted"),
        not(accessExists(db, caller.id)),
      ),
    )
    .orderBy(stages.title, stages.id);
  const candidates = rows.filter((row) => !isRetiredStage(row));
  if (candidates.length === 0) return [];
  const isEligible = await loadOfferEligibility(db, caller);
  return candidates.filter((row) => isEligible(row.stage_id));
}

async function loadOfferEligibility(db: Db, caller: Caller) {
  const { stagesFor, clearedStageIds, unlockedStageIds } = await loadSkillMapInputs(db, caller);
  // 開始前の状態を確かめる。フォーカス・受講登録による表示の特例は適用しない。
  return (stageId: string) => {
    const result = evaluateSkillMap({
      stages: stagesFor({ additionalStageId: stageId }),
      clearedStageIds,
      unlockedStageIds,
    });
    return result.visibility.get(stageId) === "full" && result.states.get(stageId) === "unlocked";
  };
}

export async function acquireAutoStageOffers(db: Db, caller: Caller): Promise<void> {
  if (!canStudyAsLearner(caller.role)) return;
  try {
    const eligible = await loadEligibleOffers(db, caller, "auto");
    if (eligible.length === 0) return;

    const ids = JSON.stringify(eligible.map((row) => row.stage_id));
    // 評価中に提供方法や割り当てが変更されることがあるので、書き込み時にも確かめる。
    await db.run(sql`
      INSERT INTO stage_entitlements (stage_id, profile_id, source, price_paid, acquired_at)
      SELECT stages.id, ${caller.id}, 'auto', 0, ${Date.now()}
      FROM stage_offers
      JOIN stages ON stages.id = stage_offers.stage_id
      WHERE stage_offers.mode = 'auto' AND stages.status = 'published' AND stages.audience = 'granted'
        AND stages.id IN (SELECT value FROM json_each(${ids}))
        AND NOT ${accessExists(db, caller.id)}
      ON CONFLICT (stage_id, profile_id) DO NOTHING
    `);
  } catch (error) {
    console.error("[stage-offers] ステージの自動公開に失敗しました", error);
  }
}

async function loadBalance(db: Db, userId: string): Promise<number> {
  const [account] = await db
    .select({ balance: pointAccounts.balance })
    .from(pointAccounts)
    .where(eq(pointAccounts.userId, userId));
  return account?.balance ?? 0;
}

export async function loadStageOffersMine(
  db: Db,
  caller: Caller,
): Promise<StageOffersMineResponse> {
  await acquireAutoStageOffers(db, caller);
  const [balance, offers] = await Promise.all([
    loadBalance(db, caller.id),
    loadEligibleOffers(db, caller, "purchase"),
  ]);
  return {
    stage_offers: {
      balance,
      offers: offers.map(({ tenantId: _tenantId, ...offer }) => ({
        ...offer,
        category: offer.category ?? "",
        has_thumbnail: Boolean(offer.thumbnail_path),
        affordable: balance >= offer.price,
      })),
    },
  };
}

async function loadPurchaseState(db: Db, caller: Caller, stageId: string) {
  const [row] = await db
    .select({
      tenantId: stages.tenantId,
      slug: stages.slug,
      audience: stages.audience,
      status: stages.status,
      mode: stageOffers.mode,
      price: stageOffers.price,
      hasAccess: sql<number>`${accessExists(db, caller.id)}`,
      balance: pointAccounts.balance,
    })
    .from(stages)
    .leftJoin(stageOffers, eq(stageOffers.stageId, stages.id))
    .leftJoin(pointAccounts, eq(pointAccounts.userId, caller.id))
    .where(eq(stages.id, stageId));
  return row;
}

function requirePurchasableStage(row: Awaited<ReturnType<typeof loadPurchaseState>>) {
  if (
    row?.audience !== "granted" ||
    row.status !== "published" ||
    row.mode !== "purchase" ||
    isRetiredStage(row)
  ) {
    throw new ApiError("対象が見つかりません", 404);
  }
  if (row.hasAccess) throw new ApiError("このステージは取得済みです", 409);
  return row;
}

function requireCurrentPrice(currentPrice: number | null, price: number) {
  if (currentPrice !== price) throw new ApiError("価格が変わりました", 409);
}

export async function purchaseStageOffer(
  db: Db,
  binding: D1Database,
  caller: Caller,
  stageId: string,
  price: number,
): Promise<StagePurchaseResponse> {
  const row = requirePurchasableStage(await loadPurchaseState(db, caller, stageId));
  const isEligible = await loadOfferEligibility(db, caller);
  if (!isEligible(stageId)) throw new ApiError("対象が見つかりません", 404);
  requireCurrentPrice(row.price, price);
  if ((row.balance ?? 0) < price) throw new ApiError("ポイントが足りません", 409);

  const id = crypto.randomUUID();
  const now = Date.now();
  const d1 = monitorD1Binds(binding);
  try {
    const [ledger, , account] = await d1.batch<{ balance: number }>([
      d1
        .prepare(
          `INSERT INTO point_ledger (id, user_id, delta, kind, ref_key, stage_id, created_at)
           SELECT ?, ?, -stage_offers.price, 'purchase', stages.id, stages.id, ?
           FROM stage_offers JOIN stages ON stages.id = stage_offers.stage_id
           WHERE stages.id = ? AND stage_offers.mode = 'purchase' AND stage_offers.price = ?
             AND stages.status = 'published' AND stages.audience = 'granted'
             AND NOT EXISTS (
               SELECT 1 FROM effective_stage_access WHERE stage_id = stages.id AND profile_id = ?
             )
           RETURNING id`,
        )
        .bind(id, caller.id, now, stageId, price, caller.id),
      // この batch の台帳行だけを使い、支払った額と取得記録をそろえる。
      d1
        .prepare(
          `INSERT INTO stage_entitlements (stage_id, profile_id, source, price_paid, acquired_at)
           SELECT stage_id, user_id, 'purchase', -delta, created_at FROM point_ledger WHERE id = ?`,
        )
        .bind(id),
      d1.prepare("SELECT balance FROM point_accounts WHERE user_id = ?").bind(caller.id),
    ]);
    if (ledger.results.length > 0 && account.results[0]) {
      return {
        purchase: { stage_id: stageId, price_paid: price, balance: account.results[0].balance },
      };
    }
  } catch (error) {
    const latest = requirePurchasableStage(await loadPurchaseState(db, caller, stageId));
    requireCurrentPrice(latest.price, price);
    if ((latest.balance ?? 0) < price) throw new ApiError("ポイントが足りません", 409);
    const [previous] = await db
      .select({ id: pointLedger.id })
      .from(pointLedger)
      .where(
        and(
          eq(pointLedger.userId, caller.id),
          eq(pointLedger.kind, "purchase"),
          eq(pointLedger.refKey, stageId),
        ),
      );
    if (previous) throw new ApiError("このステージは交換済みです", 409);
    throw error;
  }

  const latest = requirePurchasableStage(await loadPurchaseState(db, caller, stageId));
  requireCurrentPrice(latest.price, price);
  // 読み直す前に提供が再開された場合も、書き込みがなかった購入はやり直せる。
  throw new ApiError("ステージの提供条件が変わりました", 409);
}

export async function loadAdminStageOffers(db: Db): Promise<AdminStageOffersResponse> {
  const counts = db
    .select({
      stageId: stageEntitlements.stageId,
      purchaseCount:
        sql<number>`count(*) filter (where ${stageEntitlements.source} = 'purchase')`.as(
          "purchase_count",
        ),
      autoCount: sql<number>`count(*) filter (where ${stageEntitlements.source} = 'auto')`.as(
        "auto_count",
      ),
    })
    .from(stageEntitlements)
    .where(learnerOnly(stageEntitlements.profileId))
    .groupBy(stageEntitlements.stageId)
    .as("entitlement_counts");
  const rows = await db
    .select({
      stage_id: stages.id,
      slug: stages.slug,
      title: stages.title,
      status: stages.status,
      mode: stageOffers.mode,
      price: stageOffers.price,
      updated_by: stageOffers.updatedBy,
      created_at: stageOffers.createdAt,
      updated_at: stageOffers.updatedAt,
      purchase_count: counts.purchaseCount,
      auto_count: counts.autoCount,
    })
    .from(stageOffers)
    .innerJoin(stages, eq(stages.id, stageOffers.stageId))
    .leftJoin(counts, eq(counts.stageId, stageOffers.stageId))
    .orderBy(stages.title, stages.id);
  return {
    stage_offers: rows.map((row) => ({
      ...row,
      created_at: row.created_at.toISOString(),
      updated_at: row.updated_at.toISOString(),
      purchase_count: row.purchase_count ?? 0,
      auto_count: row.auto_count ?? 0,
    })),
  };
}

export async function saveStageOffer(
  db: Db,
  caller: Caller,
  stageId: string,
  mode: OfferMode,
  price: number,
): Promise<void> {
  const [stage] = await db
    .select({ tenantId: stages.tenantId, slug: stages.slug, audience: stages.audience })
    .from(stages)
    .where(eq(stages.id, stageId));
  if (!stage || isRetiredStage(stage)) throw new ApiError("対象が見つかりません", 404);
  if (stage.audience !== "granted") throw new ApiError("Extra ステージを指定してください", 400);

  const changes = { mode, price, updatedBy: caller.id, updatedAt: new Date() };
  await db
    .insert(stageOffers)
    .values({ stageId, ...changes })
    .onConflictDoUpdate({ target: stageOffers.stageId, set: changes });
}
