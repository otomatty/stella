import type { PointsMineResponse } from "@stella/shared/points";
import { msUntilNextStudyDay } from "@stella/shared/study/activity";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { isBackendConfigured } from "@/lib/backend";
import { getMyPoints } from "@/lib/points-api";
import { pointAwardMessage } from "@/lib/points-display";
import { subscribeStageCleared } from "@/lib/stage-clear-events";

type Points = PointsMineResponse["points"];

export function usePoints(userId: string | null, enabled: boolean) {
  const [result, setResult] = useState<{ userId: string; points: Points } | null>(null);
  const inFlight = useRef<{ userId: string; promise: Promise<Points> } | null>(null);
  const shown = useRef(new Set<string>());

  useEffect(() => {
    if (!enabled || !userId || !isBackendConfigured()) return;
    let active = true;
    let latest: Promise<Points> | undefined;
    const load = (fresh = false) => {
      // 同じ取得を共有し、フォーカス復帰や StrictMode で付与結果を捨てない。
      const promise =
        !fresh && inFlight.current?.userId === userId ? inFlight.current.promise : getMyPoints();
      inFlight.current = { userId, promise };
      latest = promise;
      void promise
        .then(
          (points) => {
            if (!active) return;
            if (latest === promise) setResult({ userId, points });
            // 古い取得にだけ含まれる付与も通知する。
            const awards = points.awarded.filter(({ kind, ref_key }) => {
              const key = JSON.stringify([userId, kind, ref_key]);
              if (shown.current.has(key)) return false;
              shown.current.add(key);
              return true;
            });
            const message = pointAwardMessage(awards);
            if (message) toast.success(message);
          },
          () => {
            if (active && latest === promise) setResult(null);
          },
        )
        .finally(() => {
          if (inFlight.current?.promise === promise) inFlight.current = null;
        });
    };
    const onFocus = () => load();
    const unsubscribe = subscribeStageCleared(() => load(true));
    let dayTimer: number;
    const scheduleNextStudyDay = () => {
      dayTimer = window.setTimeout(() => {
        load(true);
        scheduleNextStudyDay();
      }, msUntilNextStudyDay(Date.now()));
    };
    onFocus();
    window.addEventListener("focus", onFocus);
    scheduleNextStudyDay();
    return () => {
      active = false;
      window.removeEventListener("focus", onFocus);
      unsubscribe();
      window.clearTimeout(dayTimer);
    };
  }, [enabled, userId]);

  return enabled && result?.userId === userId ? result.points : null;
}
