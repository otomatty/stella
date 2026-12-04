import { and, eq, inArray } from "drizzle-orm";
import { READABLE_ENROLLMENT_STATUSES } from "@stella/shared/enrollment/access";
import type { Db } from "../db/client.js";
import { enrollments, stages } from "../db/schema.js";
import { loadLivePlacementTaskAttempts } from "./placement-access.js";
import type { Caller } from "./authz.js";

/** 修了後も教材は読める。手元の結果を書き込めるのは受講中だけ。 */
export async function canAccessTasks(
  db: Db,
  caller: Caller,
  stageId: string,
  access: "read" | "write" = "read",
): Promise<boolean> {
  const rows = await db
    .select({ id: stages.id })
    .from(stages)
    .innerJoin(enrollments, eq(enrollments.stageId, stages.id))
    .where(
      and(
        eq(stages.id, stageId),
        eq(stages.status, "published"),
        eq(stages.format, 2),
        eq(enrollments.userId, caller.id),
        inArray(enrollments.status, [
          ...(access === "write" ? (["active"] as const) : READABLE_ENROLLMENT_STATUSES),
        ]),
      ),
    )
    .limit(1);
  return rows.length > 0;
}

export async function canAccessTask(
  db: Db,
  caller: Caller,
  task: { stageId: string; variantOf: string | null },
  access: "read" | "write" = "read",
): Promise<boolean> {
  // 退役前の類題は履歴のため D1 に残っている。
  return task.variantOf === null && canAccessTasks(db, caller, task.stageId, access);
}

/**
 * 配布と配布履歴・レビュー状態を、飛び級テストの受験者にも返す。
 * `enrolled` は受講登録で読める人、`placement` はいまも受けられる受験だけで読める人。
 */
export async function taskReadAccess(
  db: Db,
  caller: Caller,
  task: { id: string; stageId: string; variantOf: string | null },
): Promise<"enrolled" | "placement" | null> {
  if (await canAccessTask(db, caller, task)) return "enrolled";
  return (await loadLivePlacementTaskAttempts(db, caller, task)).length > 0 ? "placement" : null;
}

export async function canReadTaskWithPlacement(
  db: Db,
  caller: Caller,
  task: { id: string; stageId: string; variantOf: string | null },
): Promise<boolean> {
  return (await taskReadAccess(db, caller, task)) !== null;
}
