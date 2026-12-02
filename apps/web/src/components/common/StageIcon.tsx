/**
 * ステージアイコン (`packages/content/stages/<slug>/icon.svg`) の共通部品。
 *
 * 使い方: アプリのシェル (`AppShell`) が `StageIconProvider` を 1 つ置いているので、
 * 画面のどこでも `<StageIcon stage={{ id: ステージID }} />` を描けばアイコンが出る。
 * アイコンが無い・まだ届いていない・取得に失敗したときは `fallback` を描く。
 *
 * アイコンはアプリ全体で 1 回、JWT 付きの一括 API (受講者 `GET /api/skill-map/icons`、
 * 管理者 `GET /api/skill-map/staff/icons`) で取り、mask-image 用の blob URL にする。
 * 公開 R2 の URL を mask に直接渡すと CORS でマスクが透明になり、中身が空白になるため。
 * ステージごとに取るとマップの評価 (D1) が N 回走る。どのステージを返すか (霧の先・
 * ロック中を返さない) はサーバが決めるので、ここでは ID で引くだけにする。
 * 色は親の `color` を継承する (`.tree-star-icon` は mask + currentColor で塗る)。
 */

import {
  createContext,
  type CSSProperties,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { isApiConfigured } from "@/lib/api-client";
import { getSkillMapIcons } from "@/lib/skill-map-api";
import { cn } from "@/lib/utils";

/** アイコンを引くのに要る、ステージのデータの一部。 */
export interface StageIconSource {
  id: string;
  /** `full` 以外 (霧の先) には出さない。省略は `full` と同じ。 */
  visibility?: string;
  /**
   * いまアイコンを出してよいか (スキルマップの星の `has_icon`)。false なら取得済みの
   * アイコンがあっても出さない — 開発者表示を切ったあとのロック中の星や、前提の免除を
   * 外されて再びロックされた星に、前の取得のアイコンを残さないため。省略 (ステージ詳細・
   * 検索など、星のデータを持たない画面) は取得済みの一覧だけで決める。
   */
  hasIcon?: boolean;
}

/** スキルマップの星から、アイコンを引く元を作る (`has_icon` が無い星には出さない)。 */
export function mapNodeIconSource(node: {
  id: string;
  visibility?: string;
  has_icon?: true;
}): StageIconSource {
  return {
    id: node.id,
    hasIcon: node.has_icon === true,
    ...(node.visibility !== undefined ? { visibility: node.visibility } : {}),
  };
}

type IconLoader = (signal: AbortSignal) => Promise<Record<string, string>>;

function revokeAll(urls: ReadonlyMap<string, string>): void {
  for (const url of urls.values()) URL.revokeObjectURL(url);
}

interface StageIconContextValue {
  urls: ReadonlyMap<string, string>;
  /** 取得が終わったか (失敗も含む)。 */
  settled: boolean;
  /** 取り直す。 */
  refetch: () => void;
}

const StageIconContext = createContext<StageIconContextValue>({
  urls: new Map(),
  settled: false,
  refetch: () => undefined,
});

interface StageIconProviderProps {
  /**
   * 取り直しの合図。受講者・ロール・受講中のステージ (と完了) が変わったら変える。
   * 霧が開けて新しく見えたステージは、盤面が `useStageIconRefresh` で知らせる。
   */
  refreshKey: string;
  /** アイコンの取り方。既定は受講者向けの `getSkillMapIcons` (管理者は staff 用)。 */
  loadIcons?: IconLoader;
  /** false の間は取らない (ステージ一覧の読み込み中に鍵が変わって取り直すのを避ける)。 */
  enabled?: boolean;
  children: ReactNode;
}

export function StageIconProvider({
  refreshKey,
  loadIcons = getSkillMapIcons,
  enabled = true,
  children,
}: StageIconProviderProps) {
  const [urls, setUrls] = useState<Map<string, string>>(() => new Map());
  const [settled, setSettled] = useState(false);
  const [nonce, setNonce] = useState(0);
  // 取得の打ち切りと、配っている blob URL の寿命は分ける。取り直しの間も古い URL は
  // 使えるままにし、新しい一覧に置き換わって描き終えてから古い URL を破棄する
  // (打ち切りの cleanup で破棄すると、一覧に残った破棄済み URL を新しい StageIcon が
  // 使ってしまい、代わりの印も出ない空白になる)。
  useEffect(() => () => revokeAll(urls), [urls]);
  // biome-ignore lint/correctness/useExhaustiveDependencies: refreshKey と nonce は再取得の合図
  useEffect(() => {
    if (!enabled || !isApiConfigured()) return;
    const ac = new AbortController();
    setSettled(false);
    void loadIcons(ac.signal)
      .then((icons) => {
        if (ac.signal.aborted) return;
        const next = new Map<string, string>();
        for (const [id, svg] of Object.entries(icons)) {
          next.set(id, URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" })));
        }
        setUrls(next);
        setSettled(true);
      })
      .catch(() => {
        if (ac.signal.aborted) return;
        setUrls(new Map());
        setSettled(true);
      });
    return () => ac.abort();
  }, [enabled, refreshKey, nonce, loadIcons]);
  const refetch = useCallback(() => setNonce((n) => n + 1), []);
  const value = useMemo(() => ({ urls, settled, refetch }), [urls, settled, refetch]);
  return <StageIconContext.Provider value={value}>{children}</StageIconContext.Provider>;
}

/**
 * 盤面に見えている、アイコンのあるステージ (`has_icon`) を知らせる。取得済みの一覧に
 * 無いものがあれば 1 回だけ取り直す (霧が開けた・割り当てられたステージ)。同じ顔ぶれで
 * 何度も取り直さない (R2 に実体が無いときに取り直しが止まらなくなるため)。
 */
export function useStageIconRefresh(
  stages: ReadonlyArray<{ id: string; has_icon?: true; visibility?: string }>,
): void {
  const { urls, settled, refetch } = useContext(StageIconContext);
  const asked = useRef<string | null>(null);
  const missing = stages
    .filter((s) => s.has_icon && (s.visibility === undefined || s.visibility === "full"))
    .map((s) => s.id)
    .filter((id) => !urls.has(id))
    .sort()
    .join(",");
  useEffect(() => {
    if (!settled || missing === "" || asked.current === missing) return;
    asked.current = missing;
    refetch();
  }, [settled, missing, refetch]);
}

/** そのステージのアイコンの blob URL。出せないときは null。 */
export function useStageIconUrl(stage: StageIconSource): string | null {
  return pickStageIconUrl(useContext(StageIconContext).urls, stage);
}

/** 取得済みの一覧から、そのステージに出してよいアイコンを選ぶ。 */
export function pickStageIconUrl(
  urls: ReadonlyMap<string, string>,
  stage: StageIconSource,
): string | null {
  if (stage.hasIcon === false) return null;
  if (stage.visibility !== undefined && stage.visibility !== "full") return null;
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

interface StageIconBadgeProps {
  stage: StageIconSource;
  /** 丸の直径の px。アイコンはその 55% ほど。 */
  size?: number;
  className?: string;
}

/**
 * 見出しや一覧の行頭に置く、丸い台座つきのアイコン。アイコンが無いステージでは
 * 何も描かない (見出しの並びを変えない)。
 */
export function StageIconBadge({ stage, size = 36, className }: StageIconBadgeProps) {
  const url = useStageIconUrl(stage);
  if (!url) return null;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-full border border-border bg-brand-soft text-brand dark:text-[#c4b5fd]",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <StageIcon stage={stage} size={Math.round(size * 0.55)} />
    </span>
  );
}
