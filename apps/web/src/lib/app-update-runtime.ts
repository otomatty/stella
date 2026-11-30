import type { AnyRouter } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  CHECK_INTERVAL_MS,
  canAutoReload,
  currentEntryFrom,
  hasNewBuild,
  parseBuildInfo,
  shouldCheck,
} from "./app-update";

const AUTO_RELOAD_KEY = "stella_app_auto_reload_at_v1";
const listeners = new Set<() => void>();
let updateAvailable = false;
let lastCheckedAt: number | null = null;
let inFlight: Promise<boolean> | null = null;
let watching = false;

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getSnapshot(): boolean {
  return updateAvailable;
}

export async function checkForUpdate({
  force = false,
}: {
  force?: boolean;
} = {}): Promise<boolean> {
  if (import.meta.env.DEV) return false;
  if (updateAvailable) return true;
  // 強制確認も実行中の通信に合流する。エラー画面が重なっても 1 本だけにする。
  if (inFlight) return inFlight;
  const now = Date.now();
  if (!shouldCheck(now, lastCheckedAt, force)) return false;
  lastCheckedAt = now;
  inFlight = (async () => {
    try {
      const response = await fetch("/version.json", { cache: "no-store" });
      if (!response.ok) return false;
      const latest = parseBuildInfo(await response.json());
      if (!hasNewBuild(currentEntryFrom(document), latest)) return false;
      updateAvailable = true;
      for (const listener of listeners) listener();
      return true;
    } catch {
      // 通信できないときや旧デプロイに version.json が無いときは、画面を妨げない。
      return false;
    }
  })();
  try {
    return await inFlight;
  } finally {
    inFlight = null;
  }
}

/** main.tsx で 1 回だけ開始する。初回表示では通信せず、戻ってきたときから確認する。 */
export function startAppUpdateWatch(router: Pick<AnyRouter, "subscribe">): void {
  if (import.meta.env.DEV || watching) return;
  watching = true;

  const checkWhenVisible = () => {
    if (document.visibilityState === "visible") void checkForUpdate();
  };
  document.addEventListener("visibilitychange", checkWhenVisible);
  window.addEventListener("focus", checkWhenVisible);
  window.setInterval(checkWhenVisible, CHECK_INTERVAL_MS);

  subscribe(() => {
    toast("新しい版の STELLA が公開されました", {
      id: "stella-app-update",
      description:
        "再読み込みすると新しい版になります。 次にページを移るときにも自動で切り替わります。",
      duration: Infinity,
      dismissible: true,
      closeButton: true,
      action: { label: "再読み込み", onClick: () => window.location.reload() },
    });
  });

  router.subscribe("onBeforeNavigate", ({ fromLocation, toLocation }) => {
    if (updateAvailable && fromLocation && fromLocation.pathname !== toLocation.pathname) {
      window.location.assign(toLocation.href);
    }
  });

  window.addEventListener("vite:preloadError", async () => {
    if (!(await checkForUpdate({ force: true }))) return;
    const now = Date.now();
    try {
      const stored = window.sessionStorage.getItem(AUTO_RELOAD_KEY);
      if (!canAutoReload(now, stored === null ? null : Number(stored))) return;
      window.sessionStorage.setItem(AUTO_RELOAD_KEY, String(now));
    } catch {
      // 保存できない環境では連発を防げないため、通常のエラー画面に任せる。
      return;
    }
    window.location.reload();
  });
}
