import type { PointsMineResponse } from "@stella/shared/points";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { isBackendConfigured } from "@/lib/backend";
import { getMyPoints } from "@/lib/points-api";
import { pointAwardMessage } from "@/lib/points-display";

type Points = PointsMineResponse["points"];

export function usePoints(userId: string | null, enabled: boolean) {
  const [result, setResult] = useState<{ userId: string; points: Points } | null>(null);
  const inFlight = useRef<{ userId: string; promise: Promise<Points> } | null>(null);
  const shown = useRef(new Set<string>());

  useEffect(() => {
    if (!enabled || !userId || !isBackendConfigured()) return;
    let active = true;
    const load = () => {
      // 同じ取得を共有し、フォーカス復帰や StrictMode で付与結果を捨てない。
      const promise =
        inFlight.current?.userId === userId ? inFlight.current.promise : getMyPoints();
      inFlight.current = { userId, promise };
      void promise
        .then(
          (points) => {
            if (!active) return;
            setResult({ userId, points });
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
            if (active) setResult(null);
          },
        )
        .finally(() => {
          if (inFlight.current?.promise === promise) inFlight.current = null;
        });
    };
    load();
    window.addEventListener("focus", load);
    return () => {
      active = false;
      window.removeEventListener("focus", load);
    };
  }, [enabled, userId]);

  return enabled && result?.userId === userId ? result.points : null;
}
