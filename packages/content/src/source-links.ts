import { isPublicSourceUrl } from "../../shared/src/tasks/source-reference.js";

/** 削除と分けて人の確認に回す理由。手動確認の記録はこのどれを確かめたかを持つ。 */
export const MANUAL_CONFIRMATION_REASONS = [
  "access-restricted",
  "timeout",
  "network-error",
  "server-error",
  "unexpected-response",
  "anchor-missing",
  "section-missing",
] as const;
export type ManualConfirmationReason = (typeof MANUAL_CONFIRMATION_REASONS)[number];

export interface SourceLinkResult {
  sourceRef: string;
  url: string;
  finalUrl?: string;
  checkedAt: string;
  status: "available" | "removed" | "manual-confirmation";
  reason: "ok" | "http-404" | "http-410" | ManualConfirmationReason;
  httpStatus?: number;
  /** ページの見出しに見つからなかった読む節。手動確認で見る場所を示す。 */
  missingSections?: string[];
}
export type FetchSource = (url: string, init: RequestInit) => Promise<Response>;

export const SOURCE_TIMEOUT_MS = 10_000;
export const SOURCE_MAX_REDIRECTS = 5;
export const SOURCE_CONCURRENCY = 4;
export async function mapSourcePages<T, R>(
  items: readonly T[],
  run: (item: T) => Promise<R>,
): Promise<R[]> {
  const results: R[] = [];
  for (let i = 0; i < items.length; i += SOURCE_CONCURRENCY)
    results.push(...(await Promise.all(items.slice(i, i + SOURCE_CONCURRENCY).map(run))));
  return results;
}
function sourceTimeout(timeoutMs: number) {
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);
  return { signal: controller.signal, expired: () => timedOut, close: () => clearTimeout(timer) };
}
async function sourceResponse(
  url: string,
  method: "HEAD" | "GET",
  signal: AbortSignal,
  fetcher: FetchSource,
) {
  const request = async (method: "HEAD" | "GET") => {
    let current = url;
    for (let redirects = 0; ; redirects++) {
      if (!isPublicSourceUrl(current)) throw new Error("参照元に公開資料の HTTP(S) URL が必要です");
      const response = await fetcher(current, { method, redirect: "manual", signal });
      if (![301, 302, 303, 307, 308].includes(response.status))
        return { response, finalUrl: response.url || current };
      await response.body?.cancel();
      const location = response.headers.get("location");
      if (!location) throw new Error("転送先の URL がありません");
      if (redirects >= SOURCE_MAX_REDIRECTS) throw new Error("参照元の転送回数が上限を超えました");
      current = new URL(location, current).href;
    }
  };
  const result = await request(method);
  const { response } = result;
  if (method === "HEAD" && [405, 501].includes(response.status)) {
    await response.body?.cancel();
    return request("GET");
  }
  return result;
}
/** 本文を読み終わるまで、リンク検査と同じタイムアウトを適用する。手動の確認には頼らない。 */
export async function fetchSourceHtml(
  url: string,
  fetcher: FetchSource = fetch,
  timeoutMs = SOURCE_TIMEOUT_MS,
): Promise<string> {
  const timeout = sourceTimeout(timeoutMs);
  try {
    const { response } = await sourceResponse(url, "GET", timeout.signal, fetcher);
    if (!response.ok || !response.headers.get("content-type")?.includes("text/html")) {
      await response.body?.cancel();
      throw new Error(`公開の HTML 本文を取得できません (HTTP ${response.status})`);
    }
    return await response.text();
  } finally {
    timeout.close();
  }
}

export const SOURCE_PDF_MAX_BYTES = 20 * 1024 * 1024;
export type SourceDocument = { kind: "html"; html: string } | { kind: "pdf"; data: Uint8Array };
/** HTML か PDF の本文を取得する。転送先も公開 URL に限り、PDF は大きさの上限を超えたら断る。 */
export async function fetchSourceDocument(
  url: string,
  fetcher: FetchSource = fetch,
  timeoutMs = SOURCE_TIMEOUT_MS,
  maxPdfBytes = SOURCE_PDF_MAX_BYTES,
): Promise<SourceDocument> {
  const timeout = sourceTimeout(timeoutMs);
  try {
    const { response } = await sourceResponse(url, "GET", timeout.signal, fetcher);
    const type = response.headers.get("content-type") ?? "";
    if (!response.ok || !(type.includes("text/html") || type.includes("application/pdf"))) {
      await response.body?.cancel();
      throw new Error(`公開の HTML・PDF 本文を取得できません (HTTP ${response.status})`);
    }
    if (type.includes("text/html")) return { kind: "html", html: await response.text() };
    const declared = Number(response.headers.get("content-length") ?? 0);
    if (declared > maxPdfBytes) {
      await response.body?.cancel();
      throw new Error("PDF が大きすぎます");
    }
    const chunks: Uint8Array[] = [];
    let size = 0;
    const reader = response.body?.getReader();
    while (reader) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxPdfBytes) {
        await reader.cancel();
        throw new Error("PDF が大きすぎます");
      }
      chunks.push(value);
    }
    const data = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      data.set(chunk, offset);
      offset += chunk.byteLength;
    }
    if (new TextDecoder().decode(data.subarray(0, 5)) !== "%PDF-")
      throw new Error("PDF として読めません");
    return { kind: "pdf", data };
  } finally {
    timeout.close();
  }
}

/** 台帳の `section` は読む節を ` / ` で区切る。`Request/Response` のような節名は割らない。 */
export function sourceSections(section: string | undefined): string[] {
  return (section ?? "")
    .split(/\s+[/／]\s+/)
    .map((name) => name.trim())
    .filter(Boolean);
}

const NAMED_ENTITIES: Readonly<Record<string, string>> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};
function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, name: string) => {
    if (!name.startsWith("#")) return NAMED_ENTITIES[name.toLowerCase()] ?? whole;
    const code = /^#x/i.test(name)
      ? Number.parseInt(name.slice(2), 16)
      : Number.parseInt(name.slice(1), 10);
    return code <= 0x10ffff ? String.fromCodePoint(code) : whole;
  });
}
/** 全角・半角、大文字・小文字、空白 (和文の前後の空白の有無を含む) の違いでは見失わない。 */
function headingKey(text: string): string {
  return decodeEntities(text).normalize("NFKC").toLowerCase().replace(/\s+/g, "");
}
/**
 * 読む節のうち、ページの見出し (h1〜h6) に見つからないもの。見出しの前後に付く節番号や
 * 記号は許すため、見出しが節名を含めば見つかったとみなす。
 */
export function missingSourceSections(html: string, sections: readonly string[]): string[] {
  const headings = [...html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1\s*>/gi)].map((m) =>
    headingKey(m[2].replace(/<[^>]*>/g, "")),
  );
  return sections.filter((name) => {
    const key = headingKey(name);
    return !headings.some((heading) => heading.includes(key));
  });
}

/**
 * 削除と、応答を確認できない状態を分ける。本文や台帳を自動で削除しない。
 * URL の `#` と台帳の `section` が指す場所は、HTML の本文を取得して確かめる。
 * 書籍の節は販売・紹介ページに載らないので照合しない。
 */
export async function checkSourceLink(
  source: { id: string; url: string; section?: string; kind?: string },
  fetcher: FetchSource = fetch,
  timeoutMs = SOURCE_TIMEOUT_MS,
  now = new Date(),
): Promise<SourceLinkResult> {
  const base = { sourceRef: source.id, url: source.url, checkedAt: now.toISOString() };
  if (!isPublicSourceUrl(source.url)) throw new Error("参照元に公開資料の HTTP(S) URL が必要です");
  const sections = source.kind === "book" ? [] : sourceSections(source.section);
  const timeout = sourceTimeout(timeoutMs);
  try {
    const url = new URL(source.url);
    const readsBody = Boolean(url.hash) || sections.length > 0;
    const { response, finalUrl } = await sourceResponse(
      source.url,
      readsBody ? "GET" : "HEAD",
      timeout.signal,
      fetcher,
    );
    const details = { ...base, httpStatus: response.status, finalUrl };
    if ([404, 410].includes(response.status)) {
      await response.body?.cancel();
      return {
        ...details,
        status: "removed",
        reason: response.status === 404 ? "http-404" : "http-410",
      };
    }
    if ([401, 403, 407, 429, 451].includes(response.status)) {
      await response.body?.cancel();
      return { ...details, status: "manual-confirmation", reason: "access-restricted" };
    }
    if (!response.ok) {
      await response.body?.cancel();
      return {
        ...details,
        status: "manual-confirmation",
        reason: response.status >= 500 ? "server-error" : "unexpected-response",
      };
    }
    // 見出しを照合できるのは HTML だけ。PDF などは応答の確認にとどめる。
    if (!readsBody || !response.headers.get("content-type")?.includes("text/html")) {
      await response.body?.cancel();
      return { ...details, status: "available", reason: "ok" };
    }
    const body = await response.text();
    if (url.hash) {
      // 不正なパーセントエンコードは通信の失敗ではないので、生の値のまま照合する。
      const raw = url.hash.slice(1);
      let anchor = raw;
      try {
        anchor = decodeURIComponent(raw);
      } catch {
        // そのまま照合する
      }
      const ids = [...body.matchAll(/(?:id|name)\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]);
      if (!ids.includes(anchor))
        return { ...details, status: "manual-confirmation", reason: "anchor-missing" };
    }
    // 節が消えてもページは残るので削除にはせず、人がページと節を確かめる。
    const missingSections = missingSourceSections(body, sections);
    if (missingSections.length > 0)
      return {
        ...details,
        status: "manual-confirmation",
        reason: "section-missing",
        missingSections,
      };
    return { ...details, status: "available", reason: "ok" };
  } catch {
    return {
      ...base,
      status: "manual-confirmation",
      reason: timeout.expired() ? "timeout" : "network-error",
    };
  } finally {
    timeout.close();
  }
}

export interface ManualLinkCheck {
  sourceRef: string;
  url: string;
  /** 確認したときの台帳の読む節。台帳の表記のまま写す。 */
  section?: string;
  /** 確かめた手動確認の理由。 */
  reason?: ManualConfirmationReason;
  /** `section-missing` のとき、見出しに見つからず人が確かめた節。 */
  missingSections?: string[];
  checkedAt: string;
  reviewer: string;
  result: "available" | "removed";
  note: string;
}
/**
 * `section` と `reason` は組で書く。両方とも無い記録は節の照合を入れる前の形として読めるが、
 * 何を確かめたか分からないので週次レポートには添えない (`findManualConfirmation`)。
 */
export function parseManualLinkChecks(raw: unknown): ManualLinkCheck[] {
  if (!Array.isArray(raw))
    throw new Error("sources/link-checks.json は手動確認記録の配列が必要です");
  return raw.map((entry) => {
    if (typeof entry !== "object" || !entry || Array.isArray(entry))
      throw new Error("手動確認記録が不正です");
    const row = entry as Record<string, unknown>;
    for (const key of ["sourceRef", "checkedAt", "reviewer", "note"])
      if (typeof row[key] !== "string" || !row[key].trim())
        throw new Error(`手動確認の ${key} が必要です`);
    if (
      !isPublicSourceUrl(row.url) ||
      !["available", "removed"].includes(String(row.result)) ||
      !Number.isFinite(Date.parse(String(row.checkedAt)))
    )
      throw new Error("手動確認の URL・結果・日時が不正です");
    const check: ManualLinkCheck = {
      sourceRef: row.sourceRef as string,
      url: row.url,
      checkedAt: row.checkedAt as string,
      reviewer: row.reviewer as string,
      result: row.result as ManualLinkCheck["result"],
      note: row.note as string,
    };
    if (row.section === undefined && row.reason === undefined && row.missingSections === undefined)
      return check;
    if (typeof row.section !== "string" || !row.section.trim())
      throw new Error("手動確認の section: 確認したときの台帳の読む節が必要です");
    if (!MANUAL_CONFIRMATION_REASONS.some((reason) => reason === row.reason))
      throw new Error(`手動確認の reason: ${MANUAL_CONFIRMATION_REASONS.join(" / ")} が必要です`);
    check.section = row.section;
    check.reason = row.reason as ManualConfirmationReason;
    if (check.reason !== "section-missing") {
      if (row.missingSections !== undefined)
        throw new Error("手動確認の missingSections は section-missing のときだけ書けます");
      return check;
    }
    const missing = row.missingSections;
    if (
      !Array.isArray(missing) ||
      missing.length === 0 ||
      !missing.every((name) => typeof name === "string" && name.trim())
    )
      throw new Error("手動確認の missingSections: 確かめた節の配列が必要です");
    check.missingSections = missing as string[];
    return check;
  });
}

const MANUAL_CHECK_TTL_MS = 7 * 24 * 60 * 60_000;
function sameSections(a: string | undefined, b: string | undefined): boolean {
  const left = sourceSections(a);
  const right = sourceSections(b);
  return left.length === right.length && left.every((name, i) => name === right[i]);
}
/**
 * 手動確認待ちの結果に添える、直近7日以内の確認記録。人が確かめたのは記録した時点の読む節と
 * 理由だけなので、資料ID・URLに加えて、台帳の `section`・手動確認の理由が同じで、見つからない節が
 * 確かめた範囲に収まる記録に限る。節の書き換え・理由の変化・新たに見失った節は確認し直す。
 */
export function findManualConfirmation(
  result: SourceLinkResult,
  source: { section?: string },
  checks: readonly ManualLinkCheck[],
  now = new Date(),
): ManualLinkCheck | undefined {
  return checks
    .filter((check) => {
      const age = now.getTime() - Date.parse(check.checkedAt);
      return (
        check.sourceRef === result.sourceRef &&
        check.url === result.url &&
        age >= 0 &&
        age <= MANUAL_CHECK_TTL_MS &&
        check.reason !== undefined &&
        check.reason === result.reason &&
        sameSections(check.section, source.section) &&
        (result.missingSections ?? []).every((name) => check.missingSections?.includes(name))
      );
    })
    .sort((a, b) => b.checkedAt.localeCompare(a.checkedAt))[0];
}
