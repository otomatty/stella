import { keptReadingQuestionIds, type ReadingQuestion } from "@stella/shared/reading/question";
import { and, eq, exists, type SQL, sql } from "drizzle-orm";

import type { Db } from "../db/client.js";
import { articles, reviewCards } from "../db/schema.js";
import { notInIds } from "./sql-in.js";

/**
 * 記事の更新で、問題文・選択肢・正解が変わった問題と消えた問題の復習カードを消す文
 * (ログは CASCADE)。解説だけの変更はカードを保つ。
 *
 * `target` は更新する記事の行を指す条件 (`articles` の列)。`previous` は差分を取った版で、
 * その版が今も現行のときだけ消す (同時の更新が古い差分で新しい版のカードを消さない)。
 * 記事の更新と同じ batch で、更新より前に置く。
 */
export function deleteStaleArticleCards(
  db: Db,
  target: SQL,
  previous: { id: string; revision: number; questions: readonly ReadingQuestion[] } | null,
  nextQuestions: readonly ReadingQuestion[],
) {
  return db.delete(reviewCards).where(
    and(
      eq(reviewCards.articleId, db.select({ id: articles.id }).from(articles).where(target)),
      notInIds(
        reviewCards.questionKey,
        keptReadingQuestionIds(previous?.questions ?? [], nextQuestions),
      ),
      exists(
        db
          .select({ one: sql`1` })
          .from(articles)
          .where(
            and(
              target,
              eq(articles.id, previous?.id ?? ""),
              eq(articles.revision, previous?.revision ?? 0),
            ),
          ),
      ),
    ),
  );
}
