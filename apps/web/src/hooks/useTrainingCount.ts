import { useCallback, useEffect, useRef, useState } from "react";
import type { SrsTrainingCount } from "@stella/shared/srs/types";
import { isBackendConfigured } from "@/lib/backend";
import { getSrsTrainingCount } from "@/lib/srs-api";

export function useTrainingCount(userId: string | null, enabled: boolean, pathname: string) {
  const [result, setResult] = useState<{ userId: string; count: SrsTrainingCount } | null>(null);
  const pending = useRef<AbortController | null>(null);
  const refetch = useCallback(async () => {
    if (!enabled || !userId || !isBackendConfigured()) return;
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    try {
      const count = await getSrsTrainingCount(controller.signal);
      if (!controller.signal.aborted) setResult({ userId, count });
    } catch {
      // ナビの取得に失敗しても、最後に取得できた件数を使う。
    }
  }, [enabled, userId]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: レッスンを離れたときもクイズの結果を反映する。
  useEffect(() => {
    void refetch();
    return () => pending.current?.abort();
  }, [refetch, pathname]);

  return { count: enabled && result?.userId === userId ? result.count : null, refetch };
}
