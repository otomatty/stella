import type {
  ArticleProgressStatus,
  ArticleStatus,
  ArticleSummary,
} from "@stella/shared/articles/article-api";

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

const articleDateFormat = new Intl.DateTimeFormat("ja-JP", { dateStyle: "medium" });

export function formatArticleDate(date: string): string {
  return articleDateFormat.format(new Date(date));
}
