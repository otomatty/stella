import { type AnyColumn, type SQL, sql } from "drizzle-orm";
import { profiles, submissions } from "../db/schema.js";

/**
 * 受講者向けの数・一覧に入れる人 (`profiles.role = 'student'`)。
 * 講師・管理者が受講者の画面で確かめるために作った受講登録・進捗・提出を数えないための条件。
 * 無効化された受講者の過去の記録は数える (外すのはロールだけ)。
 */
export function learnerOnly(userId: AnyColumn | SQL): SQL {
  return sql`${userId} in (select ${profiles.id} from ${profiles} where ${profiles.role} = 'student')`;
}

/** `learnerOnly` と同じだが、受講者 id が null の行 (旧形式・デモ由来の提出) は残す。 */
export function learnerOrUnknown(userId: AnyColumn | SQL): SQL {
  return sql`(${userId} is null or ${userId} in (select ${profiles.id} from ${profiles} where ${profiles.role} = 'student'))`;
}

/**
 * 書き方の照合 (style-review) の足場として `submissions` に入れる行 (受講者・課題なし) を除く条件。
 * AI レビューの待ち行列 (`ai_review_jobs` / `ai_reviews`) が提出 id を鍵にするためだけにある行なので、
 * 提出の一覧・件数・レポートには出さない。受講者 id で絞らない `submissions` の読み取りに足す。
 */
export function notStyleReviewAnchor(): SQL {
  return sql`${submissions.submissionMode} is not 'style-review'`;
}

/**
 * グループのメンバーとして数える・並べる人 (`profiles.role` が受講者か管理者)。
 * 管理者は管理画面から自分自身だけを参加させられ、同じグループの受講者から仲間として見える。
 * 無効なアカウントの除外 (`disabled = 0`) は呼び出し側で行う。
 */
export function groupMemberRole(userId: AnyColumn | SQL): SQL {
  return sql`${userId} in (select ${profiles.id} from ${profiles} where ${profiles.role} in ('student', 'admin'))`;
}
