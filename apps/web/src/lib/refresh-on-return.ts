export type RefreshReason = "return" | "poll";

export const RETURN_REFRESH_COALESCE_MS = 50;

type ReturnRefreshEnv = {
  win: Pick<EventTarget, "addEventListener" | "removeEventListener">;
  doc: Pick<EventTarget, "addEventListener" | "removeEventListener"> & {
    visibilityState: string;
  };
  setTimeout: (callback: () => void, ms: number) => number;
  clearTimeout: (timer: number) => void;
  setInterval: (callback: () => void, ms: number) => number;
  clearInterval: (timer: number) => void;
};

type ReturnRefreshOptions = {
  pollMs?: number | null;
};

/** ほぼ同時の戻りイベントをまとめ、表示中の定期的な読み直しも監視する。 */
export function watchReturnRefresh(
  env: ReturnRefreshEnv,
  refresh: (reason: RefreshReason) => void,
  options: ReturnRefreshOptions = {},
): () => void {
  let returnTimer: number | null = null;

  const scheduleReturnRefresh = () => {
    if (returnTimer !== null) return;
    returnTimer = env.setTimeout(() => {
      returnTimer = null;
      if (env.doc.visibilityState === "visible") refresh("return");
    }, RETURN_REFRESH_COALESCE_MS);
  };
  const onVisibilityChange = () => {
    if (env.doc.visibilityState === "visible") scheduleReturnRefresh();
  };

  env.win.addEventListener("focus", scheduleReturnRefresh);
  env.doc.addEventListener("visibilitychange", onVisibilityChange);

  const pollMs = options.pollMs;
  const timer =
    typeof pollMs === "number" && pollMs > 0
      ? env.setInterval(() => {
          if (env.doc.visibilityState !== "visible") return;
          refresh("poll");
        }, pollMs)
      : null;

  return () => {
    env.win.removeEventListener("focus", scheduleReturnRefresh);
    env.doc.removeEventListener("visibilitychange", onVisibilityChange);
    if (returnTimer !== null) env.clearTimeout(returnTimer);
    if (timer !== null) env.clearInterval(timer);
  };
}
