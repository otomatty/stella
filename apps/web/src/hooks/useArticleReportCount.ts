import { useCallback, useEffect, useRef, useState } from "react";
import { getAdminArticleReportCount } from "@/lib/articles-api";
import { isBackendConfigured } from "@/lib/backend";

/** 記事の報告を解決・取り下げしたあと、サイドバーの数を取り直させる。 */
export const ARTICLE_REPORTS_CHANGED = "stella:article-reports-changed";

/** 管理者のサイドバー「記事」に出す、未解決の報告がある記事の数。 */
export function useArticleReportCount(userId: string | null, enabled: boolean, pathname: string) {
  const [result, setResult] = useState<{ userId: string; count: number } | null>(null);
  const pending = useRef<AbortController | null>(null);
  const refetch = useCallback(async () => {
    if (!enabled || !userId || !isBackendConfigured()) return;
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    try {
      const { count } = await getAdminArticleReportCount(controller.signal);
      if (!controller.signal.aborted) setResult({ userId, count });
    } catch {
      // ナビの取得に失敗しても、最後に取得できた件数を使う。
    }
  }, [enabled, userId]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: 画面を移動するたびに数を取り直す。
  useEffect(() => {
    void refetch();
    return () => pending.current?.abort();
  }, [refetch, pathname]);

  useEffect(() => {
    const onChanged = () => void refetch();
    window.addEventListener(ARTICLE_REPORTS_CHANGED, onChanged);
    return () => window.removeEventListener(ARTICLE_REPORTS_CHANGED, onChanged);
  }, [refetch]);

  return { count: enabled && result?.userId === userId ? result.count : null, refetch };
}
