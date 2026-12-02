import { useEffect, useState } from "react";

import { isApiConfigured } from "@/lib/api-client";

/**
 * ステージアイコンを JWT 付きで 1 回取り、mask-image 用の blob URL にする。
 *
 * 公開 R2 URL を mask に直接渡すと CORS でマスクが透明になり、星の中身が空白になる。
 * 星ごとに取るとマップ評価 (D1) が N 回走るので、ツリー全体で 1 リクエストにする。
 * 届かない間・失敗したときは呼び出し側が状態グリフに落とす。
 *
 * 依存は `iconFetchKey` — 見える has_icon の集合か受講者が変わったら取り直す。
 * 空配列だと、前提のクリアなどで霧が開けても初回のバッチのままになる。
 */
export function useStageIconUrls(
  fetchKey: string,
  loadIcons: (signal: AbortSignal) => Promise<Record<string, string>>,
): Map<string, string> {
  const [urls, setUrls] = useState<Map<string, string>>(() => new Map());
  // biome-ignore lint/correctness/useExhaustiveDependencies: fetchKey は再取得トリガー (URL は固定)
  useEffect(() => {
    if (!isApiConfigured()) return;
    const ac = new AbortController();
    let created: string[] = [];
    void loadIcons(ac.signal)
      .then((icons) => {
        if (ac.signal.aborted) return;
        const next = new Map<string, string>();
        created = [];
        for (const [id, svg] of Object.entries(icons)) {
          if (ac.signal.aborted) {
            for (const url of created) URL.revokeObjectURL(url);
            created = [];
            return;
          }
          const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
          created.push(url);
          next.set(id, url);
        }
        setUrls(next);
      })
      .catch(() => {
        if (!ac.signal.aborted) setUrls(new Map());
      });
    return () => {
      ac.abort();
      for (const url of created) URL.revokeObjectURL(url);
    };
  }, [fetchKey, loadIcons]);
  return urls;
}
