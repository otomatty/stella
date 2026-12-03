import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { Moon, Search, Sun } from "@/lib/icons";
import { useTheme } from "@/hooks/useTheme";
import { HelpVideoButton } from "@/components/shell/HelpVideoButton";
import { NotificationCenter } from "@/components/shell/NotificationCenter";
import { SearchPalette } from "@/components/shell/SearchPalette";
import { TOPBAR_SLOT_ID } from "@/components/shell/TopbarSlot";
import { SidebarTrigger } from "@/components/ui/sidebar";
import type { NotificationRow } from "@stella/shared/cms/types";
import type { SearchResult } from "@stella/shared/search/types";
import type { Stage, Role } from "@/data/types";

interface TopbarProps {
  actions?: ReactNode;
  /** 検索パレットで選ばれたステージ / レッスンへの遷移 (Issue #77)。 */
  onSearchSelect: (result: SearchResult) => void;
  /** 受講者プレビュー時は公開ステージに検索を限定する。 */
  searchStageIds?: ReadonlySet<string> | null;
  /** 通知センター用のコンテキスト / データ / ハンドラ。 */
  notify: {
    role: Role;
    notifications: NotificationRow[];
    unreadCount: number;
    loading: boolean;
    onMarkRead: (id: string) => void;
    onMarkAllRead: () => void;
    onAfterCreateAnnouncement: () => void;
    stages: Stage[];
    onOpenSubmission?: (submissionId: string) => void;
    onOpenProblemLesson?: (stageId: string, lessonId: string) => void;
    onOpenLessonThread?: (stageId: string, lessonId: string, threadId: string) => void;
  };
}

/** macOS 系なら ⌘、 それ以外は Ctrl 表記にする。 */
function shortcutLabel(): string {
  if (typeof navigator === "undefined") return "⌘K";
  return /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? "⌘K" : "Ctrl K";
}

export const Topbar = ({ actions, notify, onSearchSelect, searchStageIds = null }: TopbarProps) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  // ⌘K / Ctrl+K で検索パレットを開く。 入力欄にフォーカスがあっても効かせる
  // (修飾キー付きなので通常の入力を妨げない)。
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="flex items-center gap-2 sm:gap-3.5 px-4 sm:px-7 py-3 bg-card border-b border-border sticky top-0 z-10 h-[var(--shell-header-height)]">
      {/* サイドバーの開閉。 モバイルはドロワー、 デスクトップは常設カラムのトグル
          (どちらを切るかは SidebarProvider が現在の画面幅から判断する)。 */}
      <SidebarTrigger />
      {/* 画面固有のナビゲーションの差し込み口 (TopbarSlot が portal する)。
          レッスンの目次など、 本文の表示領域を削らずに常に開けるようにしたいものを置く。 */}
      <div id={TOPBAR_SLOT_ID} className="flex items-center gap-2" />
      <div className="flex-1" />
      {/* 狭幅では検索ラベル / ショートカット表記を落としてアイコンボタンに縮退する。 */}
      <button
        type="button"
        onClick={() => setSearchOpen(true)}
        className="flex items-center gap-2 bg-sunken border border-border-2 rounded-full py-[7px] px-2 sm:pl-3.5 sm:pr-2 w-[34px] sm:w-[280px] justify-center sm:justify-start shrink-0 text-ink-3 text-[12.5px] hover:border-border-strong hover:text-ink-2"
        aria-label="ステージ・教材を検索"
      >
        <Search size={14} className="shrink-0" />
        <span className="hidden sm:block flex-1 min-w-0 text-left truncate">
          ステージ・教材を検索…
        </span>
        <span className="hidden sm:block font-display text-[10px] font-bold text-ink-3 border border-border-2 rounded-full px-2 py-[2px] bg-card">
          {shortcutLabel()}
        </span>
      </button>
      <SearchPalette
        open={searchOpen}
        onOpenChange={setSearchOpen}
        onSelect={onSearchSelect}
        allowedStageIds={searchStageIds}
      />
      <NotificationCenter
        role={notify.role}
        notifications={notify.notifications}
        unreadCount={notify.unreadCount}
        loading={notify.loading}
        onMarkRead={notify.onMarkRead}
        onMarkAllRead={notify.onMarkAllRead}
        onAfterCreateAnnouncement={notify.onAfterCreateAnnouncement}
        stages={notify.stages}
        onOpenSubmission={notify.onOpenSubmission}
        onOpenProblemLesson={notify.onOpenProblemLesson}
        onOpenLessonThread={notify.onOpenLessonThread}
      />
      {/* ライト / ダークの切り替え。 未選択のうちは OS 設定に追従し、 押した時点で固定される。 */}
      <button
        type="button"
        onClick={(event) => {
          const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
          toggleTheme({ x: left + width / 2, y: top + height / 2 });
        }}
        className="w-[34px] h-[34px] rounded-full grid place-items-center text-ink-2 hover:bg-sunken border border-transparent hover:border-border"
        title={theme === "dark" ? "ライトモードに切り替え" : "ダークモードに切り替え"}
        aria-label={theme === "dark" ? "ライトモードに切り替え" : "ダークモードに切り替え"}
      >
        {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
      </button>
      {/* 受講者が使い方の動画がある画面を開いたときだけ、動画ダイアログのボタンを表示する。 */}
      <HelpVideoButton role={notify.role} />
      {actions}
    </div>
  );
};
