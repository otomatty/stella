export interface BuildInfo {
  version: string;
  commit: string;
  entry: string;
}

export const CHECK_MIN_INTERVAL_MS = 5 * 60_000;
export const CHECK_INTERVAL_MS = 30 * 60_000;
export const AUTO_RELOAD_GUARD_MS = 60_000;

/** 配信先の切り替え中や SPA の fallback など、想定外の応答は採用しない。 */
export function parseBuildInfo(json: unknown): BuildInfo | null {
  if (typeof json !== "object" || json === null || Array.isArray(json)) return null;
  if (
    !("version" in json) ||
    typeof json.version !== "string" ||
    !("commit" in json) ||
    typeof json.commit !== "string" ||
    !("entry" in json) ||
    typeof json.entry !== "string"
  ) {
    return null;
  }
  return { version: json.version, commit: json.commit, entry: json.entry };
}

/** inline script を除き、この画面が読み込んだ入口の pathname を取る。 */
export function currentEntryFrom(doc: Document): string | null {
  const src = doc.querySelector('script[type="module"][src]')?.getAttribute("src");
  if (!src) return null;
  try {
    return new URL(src, doc.baseURI).pathname;
  } catch {
    return null;
  }
}

/**
 * 同じ版番号でのデプロイも、入口ファイルのハッシュの変化で判定する。
 * コミットは HTML の meta で渡すため、API・教材だけの変更ではハッシュは変わらない。
 */
export function hasNewBuild(currentEntry: string | null, latest: BuildInfo | null): boolean {
  return currentEntry !== null && latest !== null && currentEntry !== latest.entry;
}

/** focus と visibilitychange が続けて発生しても、確認は最短間隔を空ける。 */
export function shouldCheck(now: number, lastCheckedAt: number | null, force = false): boolean {
  return force || lastCheckedAt === null || now - lastCheckedAt >= CHECK_MIN_INTERVAL_MS;
}

/** 再読み込み後にもチャンクを読めない場合、短時間の繰り返しを止める。 */
export function canAutoReload(now: number, lastReloadAt: number | null): boolean {
  return (
    lastReloadAt === null ||
    !Number.isFinite(lastReloadAt) ||
    now - lastReloadAt >= AUTO_RELOAD_GUARD_MS
  );
}
