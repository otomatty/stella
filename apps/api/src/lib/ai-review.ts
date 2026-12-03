import type { Db } from "../db/client.js";
import { aiReviews } from "../db/schema.js";

/** 構造化出力を提出の判定に当てる前に記録する。 */
export async function recordAiReview(
  db: Db,
  review: typeof aiReviews.$inferInsert,
): Promise<string> {
  const [inserted] = await db.insert(aiReviews).values(review).returning({ id: aiReviews.id });
  if (!inserted) throw new Error("AI レビューの結果を保存できませんでした");
  return inserted.id;
}
