import { useEffect, useRef } from "react";
import { type RefreshReason, watchReturnRefresh } from "@/lib/refresh-on-return";

type RefreshOptions = {
  enabled?: boolean;
  pollMs?: number | null;
};

export function useRefreshOnReturn(
  refresh: (reason: RefreshReason) => void,
  options: RefreshOptions = {},
): void {
  const refreshRef = useRef(refresh);
  refreshRef.current = refresh;
  const { enabled = true, pollMs } = options;

  useEffect(() => {
    if (!enabled || typeof window === "undefined" || typeof document === "undefined") return;
    return watchReturnRefresh(
      {
        win: window,
        doc: document,
        setTimeout: window.setTimeout.bind(window),
        clearTimeout: window.clearTimeout.bind(window),
        setInterval: window.setInterval.bind(window),
        clearInterval: window.clearInterval.bind(window),
      },
      (reason) => refreshRef.current(reason),
      { pollMs },
    );
  }, [enabled, pollMs]);
}
