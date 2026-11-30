import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AUTO_RELOAD_GUARD_MS, CHECK_INTERVAL_MS, CHECK_MIN_INTERVAL_MS } from "./app-update";

const mocks = vi.hoisted(() => ({ toast: vi.fn() }));
vi.mock("sonner", () => ({ toast: mocks.toast }));

let runtime: typeof import("./app-update-runtime");
let browser: EventTarget;
let page: EventTarget & { visibilityState: string };
let fetchMock: ReturnType<typeof vi.fn<typeof fetch>>;
let reload: ReturnType<typeof vi.fn>;
let assign: ReturnType<typeof vi.fn>;
let storage: { getItem: ReturnType<typeof vi.fn>; setItem: ReturnType<typeof vi.fn> };
const router = { subscribe: vi.fn() };
const current = { version: "1.4.0", commit: "abc1234", entry: "/assets/index-old.js" };
const latest = { ...current, entry: "/assets/index-new.js" };

beforeEach(async () => {
  vi.resetModules();
  vi.resetAllMocks();
  vi.useFakeTimers();
  vi.setSystemTime(1_000_000);
  vi.stubEnv("DEV", false);
  browser = new EventTarget();
  page = Object.assign(new EventTarget(), {
    visibilityState: "visible",
    baseURI: "https://stella.example.test/",
    querySelector: () => ({ getAttribute: () => current.entry }),
  });
  const values = new Map<string, string>();
  storage = {
    getItem: vi.fn((key: string) => values.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => values.set(key, value)),
  };
  reload = vi.fn();
  assign = vi.fn();
  vi.stubGlobal(
    "window",
    Object.assign(browser, { setInterval, location: { reload, assign }, sessionStorage: storage }),
  );
  vi.stubGlobal("document", page);
  fetchMock = vi.fn<typeof fetch>().mockImplementation(async () => Response.json(current));
  vi.stubGlobal("fetch", fetchMock);
  runtime = await import("./app-update-runtime");
});

afterEach(() => {
  vi.clearAllTimers();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("更新の確認", () => {
  it("通信を共有し、新しい版を通知したあとは再確認しない", async () => {
    let respond: (response: Response) => void = vi.fn();
    fetchMock.mockReturnValue(
      new Promise((resolve) => {
        respond = resolve;
      }),
    );
    const listener = vi.fn();
    const removed = vi.fn();
    runtime.subscribe(listener);
    runtime.subscribe(removed)();
    const first = runtime.checkForUpdate();
    const second = runtime.checkForUpdate({ force: true });
    expect(fetchMock).toHaveBeenCalledExactlyOnceWith("/version.json", { cache: "no-store" });
    expect(runtime.getSnapshot()).toBe(false);
    respond(Response.json(latest));
    expect(await first).toBe(true);
    expect(await second).toBe(true);
    expect(runtime.getSnapshot()).toBe(true);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(removed).not.toHaveBeenCalled();
    expect(await runtime.checkForUpdate({ force: true })).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("通常の確認は 5 分空け、強制確認は間隔を無視する", async () => {
    expect(await runtime.checkForUpdate()).toBe(false);
    await runtime.checkForUpdate();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await runtime.checkForUpdate({ force: true });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(CHECK_MIN_INTERVAL_MS);
    await runtime.checkForUpdate();
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it.each([
    ["通信失敗", () => Promise.reject(new Error("offline"))],
    ["404", async () => new Response("not found", { status: 404 })],
    ["JSON でない応答", async () => new Response("<!doctype html>")],
    ["形の違う応答", async () => Response.json({ version: "2.0.0" })],
  ])("%s は無視し、次の確認で復帰できる", async (_name, response) => {
    fetchMock.mockImplementationOnce(response);
    expect(await runtime.checkForUpdate()).toBe(false);
    expect(runtime.getSnapshot()).toBe(false);
    fetchMock.mockResolvedValueOnce(Response.json(latest));
    expect(await runtime.checkForUpdate({ force: true })).toBe(true);
  });

  it("開発中は監視もエラー画面からの強制確認も行わない", async () => {
    vi.stubEnv("DEV", true);
    runtime.startAppUpdateWatch(router);
    expect(await runtime.checkForUpdate({ force: true })).toBe(false);
    browser.dispatchEvent(new Event("focus"));
    browser.dispatchEvent(new Event("vite:preloadError", { cancelable: true }));
    expect(fetchMock).not.toHaveBeenCalled();
    expect(router.subscribe).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
    expect(reload).not.toHaveBeenCalled();
  });
});

describe("画面の監視", () => {
  it("初回は確認せず、前面への復帰を間引き、前面にいる間だけ定期確認する", async () => {
    runtime.startAppUpdateWatch(router);
    runtime.startAppUpdateWatch(router);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(1);
    expect(router.subscribe).toHaveBeenCalledTimes(1);
    browser.dispatchEvent(new Event("focus"));
    page.dispatchEvent(new Event("visibilitychange"));
    await runtime.checkForUpdate();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    page.visibilityState = "hidden";
    await vi.advanceTimersByTimeAsync(CHECK_INTERVAL_MS);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    page.visibilityState = "visible";
    page.dispatchEvent(new Event("visibilitychange"));
    await runtime.checkForUpdate();
    expect(fetchMock).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(CHECK_INTERVAL_MS);
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("更新を 1 回案内し、pathname が変わる移動だけ移動先を読み込み直す", async () => {
    runtime.startAppUpdateWatch(router);
    const navigate = router.subscribe.mock.calls[0]?.[1] as (event: {
      fromLocation?: { pathname: string };
      toLocation: { pathname: string; href: string };
    }) => void;
    const destination = { pathname: "/support", href: "/support?topic=lesson#contact" };
    navigate({ fromLocation: { pathname: "/" }, toLocation: destination });
    expect(assign).not.toHaveBeenCalled();
    fetchMock.mockResolvedValue(Response.json(latest));
    await runtime.checkForUpdate({ force: true });
    await runtime.checkForUpdate({ force: true });
    expect(mocks.toast).toHaveBeenCalledTimes(1);
    expect(mocks.toast).toHaveBeenCalledWith(
      "新しい版の STELLA が公開されました",
      expect.objectContaining({
        id: "stella-app-update",
        duration: Infinity,
        closeButton: true,
        dismissible: true,
        action: { label: "再読み込み", onClick: expect.any(Function) },
      }),
    );
    navigate({ toLocation: destination });
    navigate({ fromLocation: { pathname: "/support" }, toLocation: destination });
    expect(assign).not.toHaveBeenCalled();
    navigate({ fromLocation: { pathname: "/" }, toLocation: destination });
    expect(assign).toHaveBeenCalledExactlyOnceWith(destination.href);
    mocks.toast.mock.calls[0]?.[1].action.onClick();
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("チャンクの失敗では直前の確認にかかわらず新しい版の確認を待って再読み込みする", async () => {
    runtime.startAppUpdateWatch(router);
    expect(await runtime.checkForUpdate()).toBe(false);
    let respond: (response: Response) => void = vi.fn();
    fetchMock.mockReturnValueOnce(
      new Promise((resolve) => {
        respond = resolve;
      }),
    );
    const event = new Event("vite:preloadError", { cancelable: true });
    const preventDefault = vi.spyOn(event, "preventDefault");
    browser.dispatchEvent(event);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(storage.setItem).not.toHaveBeenCalled();
    expect(reload).not.toHaveBeenCalled();
    expect(preventDefault).not.toHaveBeenCalled();
    respond(Response.json(latest));
    await vi.advanceTimersByTimeAsync(0);
    expect(storage.setItem).toHaveBeenCalledExactlyOnceWith(
      "stella_app_auto_reload_at_v1",
      "1000000",
    );
    expect(reload).toHaveBeenCalledTimes(1);
    expect(storage.setItem.mock.invocationCallOrder[0]).toBeLessThan(
      reload.mock.invocationCallOrder[0],
    );
    expect(preventDefault).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
  });

  it.each([
    ["同じ版", async () => Response.json(current)],
    ["通信失敗", () => Promise.reject(new Error("offline"))],
  ])("チャンクの失敗でも %s なら再読み込みせず、元のエラーを残す", async (_name, response) => {
    fetchMock.mockImplementationOnce(response);
    runtime.startAppUpdateWatch(router);
    const event = new Event("vite:preloadError", { cancelable: true });
    const preventDefault = vi.spyOn(event, "preventDefault");
    browser.dispatchEvent(event);
    await vi.advanceTimersByTimeAsync(0);
    expect(fetchMock).toHaveBeenCalledExactlyOnceWith("/version.json", { cache: "no-store" });
    expect(storage.setItem).not.toHaveBeenCalled();
    expect(reload).not.toHaveBeenCalled();
    expect(preventDefault).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
  });

  it("新しい版があっても自動再読み込みから 1 分は、再起動後も繰り返さない", async () => {
    fetchMock.mockImplementation(async () => Response.json(latest));
    runtime.startAppUpdateWatch(router);
    const event = new Event("vite:preloadError", { cancelable: true });
    browser.dispatchEvent(event);
    await vi.advanceTimersByTimeAsync(0);
    expect(event.defaultPrevented).toBe(false);
    expect(storage.setItem).toHaveBeenCalledWith("stella_app_auto_reload_at_v1", "1000000");
    expect(reload).toHaveBeenCalledTimes(1);
    // モジュールとウィンドウを作り直しても sessionStorage の記録は残る。
    vi.resetModules();
    runtime = await import("./app-update-runtime");
    browser = new EventTarget();
    vi.stubGlobal(
      "window",
      Object.assign(browser, {
        setInterval,
        location: { reload, assign },
        sessionStorage: storage,
      }),
    );
    runtime.startAppUpdateWatch(router);
    await vi.advanceTimersByTimeAsync(AUTO_RELOAD_GUARD_MS - 1);
    const repeated = new Event("vite:preloadError", { cancelable: true });
    browser.dispatchEvent(repeated);
    await vi.advanceTimersByTimeAsync(0);
    expect(repeated.defaultPrevented).toBe(false);
    expect(storage.setItem).toHaveBeenCalledTimes(1);
    expect(reload).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    browser.dispatchEvent(new Event("vite:preloadError", { cancelable: true }));
    await vi.advanceTimersByTimeAsync(0);
    expect(reload).toHaveBeenCalledTimes(2);
  });

  it.each(["getItem", "setItem"] as const)(
    "新しい版があっても sessionStorage.%s が使えない環境では元のエラーを残す",
    async (method) => {
      fetchMock.mockResolvedValueOnce(Response.json(latest));
      storage[method].mockImplementation(() => {
        throw new Error("storage unavailable");
      });
      runtime.startAppUpdateWatch(router);
      const event = new Event("vite:preloadError", { cancelable: true });
      const preventDefault = vi.spyOn(event, "preventDefault");
      browser.dispatchEvent(event);
      await vi.advanceTimersByTimeAsync(0);
      expect(storage[method]).toHaveBeenCalled();
      expect(preventDefault).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
      expect(reload).not.toHaveBeenCalled();
    },
  );
});
