import { Hono } from "hono";
import type { Env } from "../env.js";

export const variantReviewsRoute = new Hono<{ Bindings: Env }>();

// 更新前の Web からの呼び出しに廃止を知らせる。
variantReviewsRoute.get("/api/variant-reviews/today", (c) =>
  c.json({ error: "類題によるコードの復習は廃止されました" }, 410),
);
variantReviewsRoute.get("/api/variant-reviews/stock", (c) =>
  c.json({ error: "類題によるコードの復習は廃止されました" }, 410),
);
