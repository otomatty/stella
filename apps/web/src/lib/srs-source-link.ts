/**
 * 復習・特訓で、問題の出どころ (本の章・記事) へ見直しに戻るリンクの宛先を決める純関数。
 * ステージの問題は教材 (`materials`) のレッスンへ戻るので、ここでは null。
 */

import type { SrsQuestionSource } from "@stella/shared/srs/types";

export type SrsReviewTarget =
  | { kind: "book"; bookId: string; chapterId: string; label: string; page: string | null }
  | { kind: "article"; articleId: string; label: string; page: null };

export function srsReviewTarget(source: SrsQuestionSource | undefined): SrsReviewTarget | null {
  if (source?.kind === "book") {
    return {
      kind: "book",
      bookId: source.book_id,
      chapterId: source.chapter_id,
      label: `${source.chapter_title}を見直す`,
      page: source.page,
    };
  }
  if (source?.kind === "article") {
    return {
      kind: "article",
      articleId: source.article_id,
      label: `${source.title}を見直す`,
      page: null,
    };
  }
  return null;
}
