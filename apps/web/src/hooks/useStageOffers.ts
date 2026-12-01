import type { StageOffersMineResponse } from "@stella/shared/points";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRefreshOnReturn } from "@/hooks/useRefreshOnReturn";
import { getMyStageOffers } from "@/lib/points-api";

type StageOffers = StageOffersMineResponse["stage_offers"];
type OffersResult =
  | { status: "loading" }
  | { status: "ready"; data: StageOffers }
  | { status: "error" };

export function useStageOffers(userId: string | null, page: string) {
  const screen = page === "dash" || page === "exchange" ? page : "other";
  const [result, setResult] = useState<{
    userId: string;
    screen: string;
    state: OffersResult;
  } | null>(null);
  const pending = useRef<AbortController | null>(null);
  const refetch = useCallback(async () => {
    if (!userId) return;
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    const { signal } = controller;
    try {
      const data = await getMyStageOffers(signal);
      if (!signal.aborted) setResult({ userId, screen, state: { status: "ready", data } });
    } catch {
      if (!signal.aborted) setResult({ userId, screen, state: { status: "error" } });
    }
  }, [screen, userId]);
  useEffect(() => {
    if (!userId) return;
    // 表示する画面に入ったときも前提の修了や残高の変化を反映する。
    void refetch();
    return () => {
      pending.current?.abort();
    };
  }, [refetch, userId]);
  useRefreshOnReturn(() => void refetch(), { enabled: Boolean(userId) });

  const state: OffersResult =
    userId === null
      ? { status: "ready", data: { balance: 0, offers: [] } }
      : result?.userId === userId
        ? result.state
        : { status: "loading" };
  const hasStageOffers = state.status === "ready" && state.data.offers.length > 0;
  return {
    state:
      screen === "exchange" && userId && result?.screen !== screen
        ? ({ status: "loading" } as const)
        : state,
    hasStageOffers,
    refetch,
  };
}
