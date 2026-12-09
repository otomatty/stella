import type {
  AdminArticleSummary,
  ArticleAudienceGroup,
  ArticleCreateRequest,
  ArticleEditView,
  ArticleSaveRequest,
  ArticleSaveResult,
  AuthorArticleSummary,
  ArticleImportPreview,
  ArticleQuizResult,
  ArticleStatus,
  ArticleSummary,
  ArticleUnreadCount,
  ArticleView,
} from "@stella/shared/articles/article-api";
import { ApiClientError, apiFetch, apiFetchRaw } from "@/lib/api-client";

const ARTICLES = "/api/articles";
const ADMIN_ARTICLES = "/api/admin/articles";
const articlePath = (id: string) => `${ARTICLES}/${encodeURIComponent(id)}`;
const adminArticlePath = (id: string) => `${ADMIN_ARTICLES}/${encodeURIComponent(id)}`;

export interface ArticleAnswer {
  questionId: string;
  selected: number[];
}

export function listArticles(signal?: AbortSignal): Promise<ArticleSummary[]> {
  return apiFetch(ARTICLES, { signal });
}

export function getArticleUnreadCount(signal?: AbortSignal): Promise<ArticleUnreadCount> {
  return apiFetch(`${ARTICLES}/unread-count`, { signal });
}

export function fetchArticle(id: string, signal?: AbortSignal): Promise<ArticleView> {
  return apiFetch(articlePath(id), { signal });
}

export function submitArticleQuiz(
  id: string,
  contentHash: string,
  answers: ArticleAnswer[],
  signal?: AbortSignal,
): Promise<ArticleQuizResult> {
  return apiFetch(`${articlePath(id)}/quiz`, {
    method: "POST",
    body: { contentHash, answers },
    signal,
  });
}

export function listAdminArticles(signal?: AbortSignal): Promise<AdminArticleSummary[]> {
  return apiFetch(ADMIN_ARTICLES, { signal });
}

export function importArticle(
  text: string,
  dryRun: true,
  signal?: AbortSignal,
): Promise<ArticleImportPreview>;
export function importArticle(
  text: string,
  dryRun: false,
  signal?: AbortSignal,
): Promise<{ id: string; mode: "create" | "update" }>;
export async function importArticle(text: string, dryRun: boolean, signal?: AbortSignal) {
  const response = await apiFetchRaw(`${ADMIN_ARTICLES}/import${dryRun ? "?dryRun=1" : ""}`, {
    method: "POST",
    contentType: "application/json",
    body: text,
    signal,
  });
  return response.json();
}

export function setArticleStatus(
  id: string,
  status: ArticleStatus,
  signal?: AbortSignal,
): Promise<AdminArticleSummary> {
  return apiFetch(adminArticlePath(id), { method: "PATCH", body: { status }, signal });
}

export function deleteArticle(id: string, signal?: AbortSignal): Promise<void> {
  return apiFetch(adminArticlePath(id), { method: "DELETE", signal });
}

export function articleImportErrors(error: unknown): string[] {
  if (error instanceof ApiClientError) {
    const data = error.data;
    if (data && typeof data === "object") {
      if (error.status === 400 && "errors" in data && Array.isArray(data.errors)) {
        const messages = data.errors.filter(
          (message): message is string => typeof message === "string",
        );
        if (messages.length) return messages;
      }
      if ("error" in data && typeof data.error === "string") return [data.error];
    }
  }
  return ["記事を取り込めませんでした"];
}

export function listMyArticles(signal?: AbortSignal): Promise<AuthorArticleSummary[]> {
  return apiFetch(`${ARTICLES}/mine`, { signal });
}

export function listArticleAudienceGroups(signal?: AbortSignal): Promise<ArticleAudienceGroup[]> {
  return apiFetch(`${ARTICLES}/audience-groups`, { signal });
}

export function createArticle(
  request: ArticleCreateRequest,
  signal?: AbortSignal,
): Promise<{ id: string; revision: number }> {
  return apiFetch(ARTICLES, { method: "POST", body: request, signal });
}

export function fetchArticleForEdit(id: string, signal?: AbortSignal): Promise<ArticleEditView> {
  return apiFetch(`${articlePath(id)}/edit`, { signal });
}

export function saveArticle(
  id: string,
  request: ArticleSaveRequest,
  signal?: AbortSignal,
): Promise<ArticleSaveResult> {
  return apiFetch(articlePath(id), { method: "PATCH", body: request, signal });
}

export function deleteMyArticle(id: string, signal?: AbortSignal): Promise<void> {
  return apiFetch(articlePath(id), { method: "DELETE", signal });
}

export type ArticleSaveError = { kind: "conflict" } | { kind: "message"; message: string };

/** 保存・作成の失敗を、画面の出し分け (409 は読み込み直し、それ以外はサーバーの文) にそろえる。 */
export function articleSaveError(error: unknown): ArticleSaveError {
  if (error instanceof ApiClientError) {
    if (error.status === 409) return { kind: "conflict" };
    if (error.status === 400 || error.status === 403 || error.status === 429) {
      return { kind: "message", message: error.message };
    }
  }
  return { kind: "message", message: "保存できませんでした" };
}
