import type {
  ArticleImportPreview,
  ArticleProgressStatus,
  ArticleStatus,
  ArticleSummary,
} from "@stella/shared/articles/article-api";
import { ARTICLE_PACKAGE_LIMITS } from "@stella/shared/articles/article-package";

export const articleProgressLabel: Record<ArticleProgressStatus, string> = {
  new: "未読",
  opened: "読んだ",
  passed: "合格",
};

export const articleStatusLabel: Record<ArticleStatus, string> = {
  draft: "下書き",
  published: "公開中",
  withdrawn: "取り下げ",
};

export const articleStatusAction: Record<ArticleStatus, string> = {
  draft: "下書きに戻す",
  published: "公開する",
  withdrawn: "取り下げる",
};

export const articleStatusTargets: Record<ArticleStatus, readonly ArticleStatus[]> = {
  draft: ["published"],
  published: ["withdrawn", "draft"],
  withdrawn: ["published", "draft"],
};

export function articleTags(articles: readonly Pick<ArticleSummary, "tags">[]): string[] {
  return [...new Set(articles.flatMap(({ tags }) => tags))].sort((a, b) =>
    a.localeCompare(b, "ja"),
  );
}

export function filterArticles<T extends Pick<ArticleSummary, "tags">>(
  articles: T[],
  tag: string | null,
): T[] {
  return tag === null ? articles : articles.filter(({ tags }) => tags.includes(tag));
}

export function articleImportChanges(preview: ArticleImportPreview): string[] {
  if (!preview.changes) return [];
  const { bodyChanged, keyPointsChanged, addedQuestions, changedQuestions, removedQuestions } =
    preview.changes;
  return [
    bodyChanged ? "本文に変更あり" : "本文に変更なし",
    keyPointsChanged ? "要点に変更あり" : "要点に変更なし",
    `追加する問題 ${addedQuestions} 問`,
    `変わる問題 ${changedQuestions} 問`,
    `消える問題 ${removedQuestions} 問`,
  ];
}

export function articleImportPublishedNotice(preview: ArticleImportPreview): string | null {
  return preview.mode === "update" && preview.published
    ? "公開中の記事を更新します。開いている受講者はクイズの送信で開き直しになります"
    : null;
}

export function articleFileSizeError(size: number): string | null {
  const { maxBytes } = ARTICLE_PACKAGE_LIMITS;
  return size > maxBytes
    ? `記事ファイルは ${maxBytes.toLocaleString("ja-JP")} バイトまでです`
    : null;
}

const articleDateFormat = new Intl.DateTimeFormat("ja-JP", { dateStyle: "medium" });

export function formatArticleDate(date: string): string {
  return articleDateFormat.format(new Date(date));
}
