import { Hono } from "hono";

import type { Env } from "../env.js";
import { ApiError, canStudyAsLearner, errorResponse, getCaller } from "../lib/authz.js";
import { loadPointsMine } from "../lib/points.js";

export const pointsRoute = new Hono<{ Bindings: Env }>();

pointsRoute.get("/api/points/mine", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    if (!canStudyAsLearner(caller.role)) throw new ApiError("権限がありません", 403);
    const response = await loadPointsMine(db, c.env.DB, caller);
    c.header("Cache-Control", "private, no-store");
    return c.json(response);
  } catch (error) {
    return errorResponse(c, error);
  }
});
