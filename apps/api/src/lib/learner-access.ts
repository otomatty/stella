import { eq } from "drizzle-orm";
import type { Db } from "../db/client.js";
import { profiles } from "../db/schema.js";
import { ApiError, type Caller, isStaffRole } from "./authz.js";

export async function requireActiveLearner(db: Db, caller: Caller, userId: string) {
  const [learner] = await db
    .select({
      id: profiles.id,
      role: profiles.role,
      name: profiles.displayName,
      email: profiles.email,
      disabled: profiles.disabled,
    })
    .from(profiles)
    .where(eq(profiles.id, userId))
    .limit(1);
  if (!learner || learner.disabled) throw new ApiError("受講者が見つかりません", 404);
  if (caller.id !== userId && !isStaffRole(caller.role)) {
    throw new ApiError("権限がありません", 403);
  }
  return learner as Caller;
}
