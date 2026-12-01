export type RefreshReason = "return" | "poll";

export const RETURN_REFRESH_MIN_INTERVAL_MS = 2_000;

type ReturnRefreshEnv = {
  win: Pick<EventTarget, "addEventListener" | "removeEventListener">;
  doc: Pick<EventTarget, "addEventListener" | "removeEventListener"> & {
    visibilityState: string;
  };
  now: () => number;
  setInterval: (callback: () => void, ms: number) => number;
  clearInterval: (timer: number) => void;
};

type ReturnRefreshOptions = {
  minIntervalMs?: number;
  pollMs?: number | null;
};

/** 画面へ戻ったときと、表示中の定期的な読み直しをまとめて監視する。 */
export function watchReturnRefresh(
  env: ReturnRefreshEnv,
  refresh: (reason: RefreshReason) => void,
  options: ReturnRefreshOptions = {},
): () => void {
  const minIntervalMs = options.minIntervalMs ?? RETURN_REFRESH_MIN_INTERVAL_MS;
  let lastRefreshAt = env.now();

  const refreshOnReturn = () => {
    if (env.doc.visibilityState !== "visible") return;
    const now = env.now();
    if (now - lastRefreshAt < minIntervalMs) return;
    lastRefreshAt = now;
    refresh("return");
  };
  const onVisibilityChange = () => {
    if (env.doc.visibilityState === "visible") refreshOnReturn();
  };

  env.win.addEventListener("focus", refreshOnReturn);
  env.doc.addEventListener("visibilitychange", onVisibilityChange);

  const pollMs = options.pollMs;
  const timer =
    typeof pollMs === "number" && pollMs > 0
      ? env.setInterval(() => {
          if (env.doc.visibilityState !== "visible") return;
          lastRefreshAt = env.now();
          refresh("poll");
        }, pollMs)
      : null;

  return () => {
    env.win.removeEventListener("focus", refreshOnReturn);
    env.doc.removeEventListener("visibilitychange", onVisibilityChange);
    if (timer !== null) env.clearInterval(timer);
  };
}
