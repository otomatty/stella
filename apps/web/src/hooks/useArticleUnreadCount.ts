import { useCallback, useEffect, useRef, useState } from "react";
import { getArticleUnreadCount } from "@/lib/articles-api";
import { isBackendConfigured } from "@/lib/backend";

/** 記事を開いた (閲覧が記録された) あと、サイドバーの未読の数を取り直させる。 */
export const ARTICLE_OPENED = "stella:article-opened";

export function useArticleUnreadCount(userId: string | null, enabled: boolean, pathname: string) {
  const [result, setResult] = useState<{ userId: string; count: number } | null>(null);
  const pending = useRef<AbortController | null>(null);
  const refetch = useCallback(async () => {
    if (!enabled || !userId || !isBackendConfigured()) return;
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    try {
      const { count } = await getArticleUnreadCount(controller.signal);
      if (!controller.signal.aborted) setResult({ userId, count });
    } catch {
      // ナビの取得に失敗しても、最後に取得できた件数を使う。
    }
  }, [enabled, userId]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: 画面を移動するたびに未読の数を取り直す。
  useEffect(() => {
    void refetch();
    return () => pending.current?.abort();
  }, [refetch, pathname]);

  useEffect(() => {
    const onOpened = () => void refetch();
    window.addEventListener(ARTICLE_OPENED, onOpened);
    return () => window.removeEventListener(ARTICLE_OPENED, onOpened);
  }, [refetch]);

  return { count: enabled && result?.userId === userId ? result.count : null };
}
