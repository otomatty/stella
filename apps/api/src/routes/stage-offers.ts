import { eq } from "drizzle-orm";
import { Hono } from "hono";
import { stageOffers } from "../db/schema.js";
import type { Env } from "../env.js";
import { clientIp, recordAudit } from "../lib/audit.js";
import {
  ApiError,
  canStudyAsLearner,
  errorResponse,
  getCaller,
  requireAdmin,
} from "../lib/authz.js";
import {
  loadAdminStageOffers,
  loadStageOffersMine,
  purchaseStageOffer,
  saveStageOffer,
} from "../lib/stage-offers.js";

export const stageOffersRoute = new Hono<{ Bindings: Env }>();

function isPurchasePrice(price: unknown): price is number {
  return typeof price === "number" && Number.isInteger(price) && price >= 1 && price <= 100000;
}

stageOffersRoute.get("/api/stage-offers/mine", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    if (!canStudyAsLearner(caller.role)) throw new ApiError("権限がありません", 403);
    const response = await loadStageOffersMine(db, caller);
    c.header("Cache-Control", "private, no-store");
    return c.json(response);
  } catch (error) {
    return errorResponse(c, error);
  }
});

stageOffersRoute.post("/api/stage-offers/:stageId/purchase", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    if (!canStudyAsLearner(caller.role)) throw new ApiError("権限がありません", 403);
    const body = (await c.req.json().catch(() => null)) as { price?: unknown } | null;
    const price = body?.price;
    if (!isPurchasePrice(price))
      throw new ApiError("価格は 1〜100000 の整数で指定してください", 400);

    const stageId = c.req.param("stageId");
    const response = await purchaseStageOffer(db, c.env.DB, caller, stageId, price);
    await recordAudit(db, caller, {
      action: "stage_purchase",
      targetType: "stage",
      targetId: stageId,
      ip: clientIp(c),
      metadata: { price_paid: response.purchase.price_paid },
    });
    return c.json(response);
  } catch (error) {
    return errorResponse(c, error);
  }
});

stageOffersRoute.get("/api/admin/stage-offers", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    requireAdmin(caller);
    return c.json(await loadAdminStageOffers(db));
  } catch (error) {
    return errorResponse(c, error);
  }
});

stageOffersRoute.put("/api/admin/stage-offers/:stageId", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    requireAdmin(caller);
    const body = (await c.req.json().catch(() => null)) as {
      mode?: unknown;
      price?: unknown;
    } | null;
    const mode = body?.mode;
    const price = body?.price;
    if (mode !== "auto" && mode !== "purchase") {
      throw new ApiError("提供方法が不正です", 400);
    }
    const amount = mode === "auto" && price === undefined ? 0 : price;
    if (typeof amount !== "number" || (mode === "auto" ? amount !== 0 : !isPurchasePrice(amount))) {
      throw new ApiError("価格が不正です", 400);
    }

    const stageId = c.req.param("stageId");
    await saveStageOffer(db, caller, stageId, mode, amount);
    await recordAudit(db, caller, {
      action: "stage_offer_update",
      targetType: "stage",
      targetId: stageId,
      ip: clientIp(c),
      metadata: { mode, price: amount },
    });
    return c.json({ ok: true });
  } catch (error) {
    return errorResponse(c, error);
  }
});

stageOffersRoute.delete("/api/admin/stage-offers/:stageId", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    requireAdmin(caller);
    const stageId = c.req.param("stageId");
    const [deleted] = await db
      .delete(stageOffers)
      .where(eq(stageOffers.stageId, stageId))
      .returning({ mode: stageOffers.mode, price: stageOffers.price });
    if (deleted) {
      await recordAudit(db, caller, {
        action: "stage_offer_delete",
        targetType: "stage",
        targetId: stageId,
        ip: clientIp(c),
        metadata: deleted,
      });
    }
    return c.json({ ok: true });
  } catch (error) {
    return errorResponse(c, error);
  }
});
