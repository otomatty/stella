/**
 * Extra ステージの割り当てを差分で書く。
 *
 * 何を書くかは純関数で決める。INSERT は `rowsPerInsert` で測った行数に分け、
 * DELETE は `inIds` で ID を 1 バインドにまとめる。
 */

import { and, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/d1";

import type { Db } from "../db/client.js";
import { stageGrants } from "../db/schema.js";
import { chunk, D1_MAX_BOUND_PARAMS, rowsPerInsert } from "./enrollment-bulk.js";
import { isAssignableStageGrantProfile, type StageGrantParse } from "./stage-grant-learners.js";
import { inIds } from "./sql-in.js";

export interface StageGrantDiff {
  add: string[];
  remove: string[];
}

export interface PreparedStageGrantDiff {
  /** このステージに新たに足す。既にある人は含まない。 */
  added: string[];
  /** 外す依頼。割り当てが無くても delete は空振りする。 */
  removed: string[];
}

const UNASSIGNABLE = "割当できないユーザーが含まれています";

function readIdList(value: unknown, label: string): StageGrantParse<string[]> {
  if (value === undefined) return { ok: true, value: [] };
  if (!Array.isArray(value) || !value.every((id) => typeof id === "string")) {
    return { ok: false, error: `${label} は文字列の配列で指定してください` };
  }
  return {
    ok: true,
    value: [...new Set(value.map((id) => id.trim()).filter((id) => id !== ""))],
  };
}

function sharesId(left: readonly string[], right: readonly string[]): boolean {
  const ids = new Set(left);
  return right.some((id) => ids.has(id));
}

/** 両方とも空、または追加と削除 が重なれば、その説明。 */
export function stageGrantDiffShapeError(diff: StageGrantDiff): string | null {
  if (sharesId(diff.add, diff.remove)) {
    return "同じユーザーを追加と削除の両方に指定できません";
  }
  if (diff.add.length === 0 && diff.remove.length === 0) {
    return "変更するユーザーを指定してください";
  }
  return null;
}

export function parseStageGrantDiff(body: unknown): StageGrantParse<StageGrantDiff> {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { ok: false, error: "変更内容はオブジェクトで指定してください" };
  }
  const record = body as Record<string, unknown>;
  for (const value of [record.exempt, record.unexempt]) {
    if (value !== undefined && (!Array.isArray(value) || value.length > 0)) {
      return { ok: false, error: "前提の免除は廃止しました" };
    }
  }
  const add = readIdList(record.add, "add");
  if (!add.ok) return add;
  const remove = readIdList(record.remove, "remove");
  if (!remove.ok) return remove;
  const diff = { add: add.value, remove: remove.value };
  const shape = stageGrantDiffShapeError(diff);
  if (shape) return { ok: false, error: shape };
  return { ok: true, value: diff };
}

export function prepareStageGrantDiff(
  diff: StageGrantDiff,
  profiles: ReadonlyMap<string, { role: string; disabled: boolean }>,
  assigned: ReadonlySet<string>,
): StageGrantParse<PreparedStageGrantDiff> {
  for (const id of diff.add) {
    const profile = profiles.get(id);
    if (!profile || !isAssignableStageGrantProfile(profile)) {
      return { ok: false, error: UNASSIGNABLE };
    }
  }
  return {
    ok: true,
    value: {
      added: diff.add.filter((id) => !assigned.has(id)),
      removed: [...diff.remove],
    },
  };
}

export function assignmentAfterDiff(
  assigned: ReadonlySet<string>,
  plan: PreparedStageGrantDiff,
): Set<string> {
  const nextAssigned = new Set(assigned);
  for (const id of plan.removed) nextAssigned.delete(id);
  for (const id of plan.added) nextAssigned.add(id);
  return nextAssigned;
}

/** 祖先ステージへ足す行。既にある組は触らない。 */
export function ancestorGrantRows(
  ancestorStageIds: readonly string[],
  profileIds: readonly string[],
  existing: ReadonlySet<string>,
): { stageId: string; profileId: string }[] {
  const rows: { stageId: string; profileId: string }[] = [];
  for (const stageId of ancestorStageIds) {
    for (const profileId of profileIds) {
      if (existing.has(`${stageId}\0${profileId}`)) continue;
      rows.push({ stageId, profileId });
    }
  }
  return rows;
}

export function groupAncestorGrants(
  rows: readonly { stageId: string; profileId: string }[],
): { stage_id: string; profile_ids: string[] }[] {
  const grouped = new Map<string, string[]>();
  for (const row of rows) {
    const list = grouped.get(row.stageId) ?? [];
    list.push(row.profileId);
    grouped.set(row.stageId, list);
  }
  return [...grouped.entries()].map(([stage_id, profile_ids]) => ({ stage_id, profile_ids }));
}

function measureDb(): Db {
  const dummy = {
    prepare: () => ({ bind: () => ({}) }),
    batch: async () => [],
    exec: async () => ({}),
    dump: async () => "",
  };
  return drizzle(dummy as never);
}

const measured = measureDb();

function sampleIds(count: number): string[] {
  return Array.from({ length: count }, (_, index) => `measure-${index}`);
}

/** ステージ id を `in` に並べる文の、1 文あたりの件数。 */
export function stageIdListChunkSize(
  build: (db: Db, ids: string[]) => { toSQL: () => { params: unknown[] } },
): number {
  return rowsPerInsert((count) => build(measured, sampleIds(count)));
}

type GrantInsert = typeof stageGrants.$inferInsert;

function insertGrants(db: Db, rows: GrantInsert[]) {
  return db.insert(stageGrants).values(rows).onConflictDoNothing();
}

function deleteGrants(db: Db, stageId: string, profileIds: readonly string[]) {
  return db
    .delete(stageGrants)
    .where(and(eq(stageGrants.stageId, stageId), inIds(stageGrants.profileId, profileIds)));
}

export interface StageGrantWriteInput {
  stageId: string;
  grantedBy: string;
  grantRows: readonly {
    stageId: string;
    profileId: string;
    sourceName?: string | null;
    dueAt?: string | null;
    message?: string | null;
  }[];
  removeProfileIds: readonly string[];
}

export function grantRowsByStageStatements(db: Db, stageIds: readonly string[]) {
  return chunk([...stageIds], D1_MAX_BOUND_PARAMS).map((part) =>
    db
      .select({ stageId: stageGrants.stageId, profileId: stageGrants.profileId })
      .from(stageGrants)
      .where(inIds(stageGrants.stageId, part)),
  );
}

/** 差分の insert / delete を、どの文も 100 バインド以下になるよう分ける。 */
export function planStageGrantWriteStatements(db: Db, input: StageGrantWriteInput) {
  const statements = [];
  if (input.removeProfileIds.length > 0) {
    statements.push(deleteGrants(db, input.stageId, input.removeProfileIds));
  }
  if (input.grantRows.length > 0) {
    const size = rowsPerInsert((count) =>
      insertGrants(
        measured,
        Array.from({ length: count }, (_, index) => ({
          stageId: input.stageId,
          profileId: `measure-${index}`,
          grantedBy: input.grantedBy,
          sourceName: "measure",
          dueAt: "measure",
          message: "measure",
        })),
      ),
    );
    const rows = input.grantRows.map((row) => ({ ...row, grantedBy: input.grantedBy }));
    for (const part of chunk(rows, size)) statements.push(insertGrants(db, part));
  }
  return statements;
}
