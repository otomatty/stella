import type {
  ArticleAudience,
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

/** 公開範囲の表示。グループ公開はグループ名を添える。 */
export function articleAudienceLabel(audience: ArticleAudience, groupNames: readonly string[]) {
  if (audience === "app") return "全体";
  return groupNames.length > 0 ? `グループ: ${groupNames.join("、")}` : "グループ";
}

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
