import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { RETURN_REFRESH_MIN_INTERVAL_MS, watchReturnRefresh } from "./refresh-on-return";

function createEnv() {
  const win = new EventTarget();
  const doc = Object.assign(new EventTarget(), { visibilityState: "visible" });
  return {
    win,
    doc,
    env: { win, doc, now: Date.now, setInterval, clearInterval },
  };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(1_000_000);
});

afterEach(() => {
  vi.clearAllTimers();
  vi.useRealTimers();
});

describe("watchReturnRefresh", () => {
  it("登録直後の focus は無視し、最短間隔後の focus で読み直す", () => {
    const { win, env } = createEnv();
    const refresh = vi.fn();
    watchReturnRefresh(env, refresh);
    win.dispatchEvent(new Event("focus"));
    expect(refresh).not.toHaveBeenCalled();
    vi.advanceTimersByTime(RETURN_REFRESH_MIN_INTERVAL_MS);
    win.dispatchEvent(new Event("focus"));
    expect(refresh).toHaveBeenCalledExactlyOnceWith("return");
  });

  it("focus と visibilitychange が続いても一度だけ読み直す", () => {
    const { win, doc, env } = createEnv();
    const refresh = vi.fn();
    watchReturnRefresh(env, refresh);
    vi.advanceTimersByTime(RETURN_REFRESH_MIN_INTERVAL_MS);
    win.dispatchEvent(new Event("focus"));
    doc.dispatchEvent(new Event("visibilitychange"));
    expect(refresh).toHaveBeenCalledTimes(1);
  });

  it("hidden への visibilitychange では読み直さない", () => {
    const { doc, env } = createEnv();
    const refresh = vi.fn();
    watchReturnRefresh(env, refresh);
    vi.advanceTimersByTime(RETURN_REFRESH_MIN_INTERVAL_MS);
    doc.visibilityState = "hidden";
    doc.dispatchEvent(new Event("visibilitychange"));
    expect(refresh).not.toHaveBeenCalled();
  });

  it("表示中だけ指定間隔で読み直す", () => {
    const { doc, env } = createEnv();
    const refresh = vi.fn();
    watchReturnRefresh(env, refresh, { pollMs: 1_000 });
    vi.advanceTimersByTime(2_000);
    expect(refresh).toHaveBeenCalledTimes(2);
    expect(refresh).toHaveBeenLastCalledWith("poll");
    doc.visibilityState = "hidden";
    vi.advanceTimersByTime(2_000);
    expect(refresh).toHaveBeenCalledTimes(2);
    doc.visibilityState = "visible";
    vi.advanceTimersByTime(1_000);
    expect(refresh).toHaveBeenCalledTimes(3);
  });

  it("pollMs が null なら定期的に読み直さない", () => {
    const { env } = createEnv();
    const refresh = vi.fn();
    watchReturnRefresh(env, refresh, { pollMs: null });
    vi.advanceTimersByTime(60_000);
    expect(refresh).not.toHaveBeenCalled();
  });

  it("解除後はイベントもタイマーも処理しない", () => {
    const { win, doc, env } = createEnv();
    const refresh = vi.fn();
    const stop = watchReturnRefresh(env, refresh, { pollMs: 1_000 });
    stop();
    vi.advanceTimersByTime(2_000);
    win.dispatchEvent(new Event("focus"));
    doc.dispatchEvent(new Event("visibilitychange"));
    expect(refresh).not.toHaveBeenCalled();
  });
});
