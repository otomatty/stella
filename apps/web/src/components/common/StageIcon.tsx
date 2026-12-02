/**
 * ステージアイコン (`packages/content/stages/<slug>/icon.svg`) の共通部品。
 *
 * 使い方: 画面の上のほうに `StageIconProvider` を 1 つ置き、その中のどこでも
 * `<StageIcon stage={…} />` にステージのデータ (`id` と `has_icon`) を渡せば描ける。
 * アイコンが無い・届いていない・取得に失敗したときは `fallback` を描く。
 *
 * アイコンは画面ごとに 1 回だけ、JWT 付きの一括 API (`GET /api/skill-map/icons`) で取り、
 * mask-image 用の blob URL にする。公開 R2 の URL を mask に直接渡すと CORS でマスクが
 * 透明になり、中身が空白になるため。ステージごとに取るとマップの評価 (D1) が N 回走る。
 * 色は親の `color` を継承する (`.tree-star-icon` は mask + currentColor で塗る)。
 */

import {
  createContext,
  type CSSProperties,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import { iconFetchKey } from "@/components/learner/tree/icon-fetch-key";
import { isApiConfigured } from "@/lib/api-client";
import { getSkillMapIcons } from "@/lib/skill-map-api";
import { cn } from "@/lib/utils";

/** アイコンを引くのに要る、ステージのデータの一部 (スキルマップの星の形)。 */
export interface StageIconSource {
  id: string;
  has_icon?: true;
  /** `full` 以外 (霧の先) には出さない。省略は `full` と同じ。 */
  visibility?: string;
}

type IconLoader = (signal: AbortSignal) => Promise<Record<string, string>>;

const StageIconUrlsContext = createContext<ReadonlyMap<string, string>>(new Map());

/**
 * アイコンを JWT 付きで 1 回取り、mask-image 用の blob URL にする。
 *
 * 依存は `iconFetchKey` — 見える has_icon の集合か受講者が変わったら取り直す。
 * 空配列だと、前提のクリアなどで霧が開けても初回のバッチのままになる。
 */
function useStageIconUrls(fetchKey: string, loadIcons: IconLoader): Map<string, string> {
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

interface StageIconProviderProps {
  /** 取り直しの合図に使う (受講者が変わったら取り直す)。 */
  userId: string | null;
  /** この画面に出すステージ。`has_icon` の集合が変わったら取り直す。 */
  stages: readonly StageIconSource[];
  /** アイコンの取り方。既定は受講者向けの `getSkillMapIcons` (管理者の盤面は staff 用)。 */
  loadIcons?: IconLoader;
  children: ReactNode;
}

export function StageIconProvider({
  userId,
  stages,
  loadIcons = getSkillMapIcons,
  children,
}: StageIconProviderProps) {
  const urls = useStageIconUrls(iconFetchKey(userId, stages), loadIcons);
  return <StageIconUrlsContext.Provider value={urls}>{children}</StageIconUrlsContext.Provider>;
}

/** そのステージのアイコンの blob URL。出せないときは null。 */
export function useStageIconUrl(stage: StageIconSource): string | null {
  const urls = useContext(StageIconUrlsContext);
  if (!stage.has_icon || (stage.visibility !== undefined && stage.visibility !== "full")) {
    return null;
  }
  return urls.get(stage.id) ?? null;
}

interface StageIconProps {
  stage: StageIconSource;
  /** 一辺の px。 */
  size?: number;
  /** アイコンを出せないときに描くもの (状態の印など)。 */
  fallback?: ReactNode;
  className?: string;
}

/** ステージのアイコン。色は親の文字色を使う。 */
export function StageIcon({ stage, size = 16, fallback = null, className }: StageIconProps) {
  const url = useStageIconUrl(stage);
  if (!url) return <>{fallback}</>;
  return (
    <span
      aria-hidden="true"
      className={cn("tree-star-icon shrink-0", className)}
      style={
        {
          width: size,
          height: size,
          "--star-icon": `url("${url}")`,
        } as CSSProperties
      }
    />
  );
}
