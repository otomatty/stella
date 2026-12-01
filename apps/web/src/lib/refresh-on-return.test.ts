import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { RETURN_REFRESH_COALESCE_MS, watchReturnRefresh } from "./refresh-on-return";

function createEnv() {
  const win = new EventTarget();
  const doc = Object.assign(new EventTarget(), { visibilityState: "visible" });
  return {
    win,
    doc,
    env: { win, doc, setTimeout, clearTimeout, setInterval, clearInterval },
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
  it("登録直後の focus でもまとめる時間の後に読み直す", () => {
    const { win, env } = createEnv();
    const refresh = vi.fn();
    watchReturnRefresh(env, refresh);
    win.dispatchEvent(new Event("focus"));
    expect(refresh).not.toHaveBeenCalled();
    vi.advanceTimersByTime(RETURN_REFRESH_COALESCE_MS);
    expect(refresh).toHaveBeenCalledExactlyOnceWith("return");
  });

  it("同時の focus と visibilitychange を一度にまとめる", () => {
    const { win, doc, env } = createEnv();
    const refresh = vi.fn();
    watchReturnRefresh(env, refresh);
    win.dispatchEvent(new Event("focus"));
    doc.dispatchEvent(new Event("visibilitychange"));
    win.dispatchEvent(new Event("focus"));
    vi.advanceTimersByTime(RETURN_REFRESH_COALESCE_MS);
    expect(refresh).toHaveBeenCalledTimes(1);
  });

  it("まとめる時間より間を空けた focus はそれぞれ読み直す", () => {
    const { win, env } = createEnv();
    const refresh = vi.fn();
    watchReturnRefresh(env, refresh);
    win.dispatchEvent(new Event("focus"));
    vi.advanceTimersByTime(RETURN_REFRESH_COALESCE_MS + 100);
    win.dispatchEvent(new Event("focus"));
    vi.advanceTimersByTime(RETURN_REFRESH_COALESCE_MS);
    expect(refresh).toHaveBeenCalledTimes(2);
  });

  it("hidden への変更と、実行前に hidden になった focus は読み直さない", () => {
    const { win, doc, env } = createEnv();
    const refresh = vi.fn();
    watchReturnRefresh(env, refresh);
    doc.visibilityState = "hidden";
    doc.dispatchEvent(new Event("visibilitychange"));
    vi.advanceTimersByTime(RETURN_REFRESH_COALESCE_MS);
    win.dispatchEvent(new Event("focus"));
    vi.advanceTimersByTime(RETURN_REFRESH_COALESCE_MS);
    expect(refresh).not.toHaveBeenCalled();

    doc.visibilityState = "visible";
    win.dispatchEvent(new Event("focus"));
    doc.visibilityState = "hidden";
    vi.advanceTimersByTime(RETURN_REFRESH_COALESCE_MS);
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
    win.dispatchEvent(new Event("focus"));
    stop();
    vi.advanceTimersByTime(2_000);
    win.dispatchEvent(new Event("focus"));
    doc.dispatchEvent(new Event("visibilitychange"));
    expect(refresh).not.toHaveBeenCalled();
  });
});
