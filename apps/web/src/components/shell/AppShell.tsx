import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Outlet, useNavigate, useRouter, useRouterState } from "@tanstack/react-router";
import { toast } from "sonner";
import { CURRENT_USER } from "@/demo/fixtures";
import type { Stage, Role, User } from "@/data/types";
import { useStages, useEnrolledStages } from "@/data/stages-source";
import { StageIconProvider } from "@/components/common/StageIcon";
import { getSkillMapIcons, getStaffSkillMapIcons } from "@/lib/skill-map-api";
import { useAuthSession } from "@/hooks/useAuthSession";
import { isBackendConfigured } from "@/lib/backend";
import { signOut as authSignOut } from "@/lib/auth";
import { configureRemoteSync, deriveStageProgress } from "@/lib/lesson-progress";
import { useLessonProgressMap } from "@/hooks/useLessonProgress";
import type { SearchResult } from "@stella/shared/search/types";

import { AppSidebar } from "@/components/shell/AppSidebar";
import { Topbar } from "@/components/shell/Topbar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { LoginScreen } from "@/components/shell/LoginScreen";
import { InviteRequiredScreen } from "@/components/shell/InviteRequiredScreen";
import { resolveUiRole } from "@/lib/ui-role";
import { AppShellContext, type AppShellValue } from "@/components/shell/app-shell-context";

import { StageClearDialog } from "@/components/learner/StageClearDialog";
import { DevModeFab } from "@/components/common/DevModeFab";
import { TweaksPanel } from "@/components/common/TweaksPanel";
import { PageSkeleton } from "@/components/ui/skeleton";
import { usePendingReviewCount, useSubmissionsAutoRefresh } from "@/hooks/useSubmissions";
import { useArticleReportCount } from "@/hooks/useArticleReportCount";
import { useArticleUnreadCount } from "@/hooks/useArticleUnreadCount";
import { useTrainingCount } from "@/hooks/useTrainingCount";
import { useStageOffers } from "@/hooks/useStageOffers";
import { useMyGroups } from "@/hooks/useMyGroups";
import { useBookCapabilities } from "@/hooks/useBookCapabilities";
import { useMyCertificates } from "@/hooks/useMyCertificates";
import { useNotifications } from "@/hooks/useNotifications";

/**
 * シェルの表示フェーズ (受講者向けの学習単位である `Stage` とは別物)。
 * fixtures フロー (バックエンド未設定) のときだけ分岐に使う。
 */
type AuthStage = "login" | "tenant-select" | "app";

/** ログイン完了後に戻す URL の保存先 (AuthCallback が読み取る)。 */
export const POST_LOGIN_REDIRECT_KEY = "stella_post_login_redirect_v1";

/**
 * 直近に開いていた受講位置。 ステージ本体は肥大 / 陳腐化するので ID だけを保存し、
 * ダッシュボードの「続きから学習」やサイドバーの「現在のレッスン」の解決に使う。
 */
interface LastLocation {
  stageId: string;
  lessonId: string | null;
}

/**
 * TODO(stage-rename-compat): 旧形式の保存値の救済。 十分に行き渡ったら削除
 * リネーム前に保存された `{ courseId, lessonId }` を 1 回だけ読み替える
 * (次の保存で `stageId` 形に上書きされる)。
 */
type PersistedLastLocation = Partial<LastLocation> & { courseId?: string };

function readLastLocation(saved: PersistedLastLocation | null | undefined): LastLocation | null {
  const stageId = saved?.stageId ?? saved?.courseId;
  if (!stageId) return null;
  return { stageId, lessonId: saved?.lessonId ?? null };
}

interface PersistedState {
  /** localStorage `lms_state` のキー名は据え置き (保存済みの値を読み落とさないため)。 */
  stage?: AuthStage;
  role?: Role;
  lastLocation?: PersistedLastLocation | null;
  /** staff が受講者シェルを開いているときだけ 'learner'。 API の role は変えない。 */
  uiRoleOverride?: Role | null;
}

const DEFAULTS = {
  role: "learner" as Role,
};

/** デモ用 localStorage の旧ロールは、今の画面ロールに無い値を受講者へ戻す。 */
function readSavedRole(role: unknown): Role {
  return role === "admin" ? "admin" : DEFAULTS.role;
}

function loadSaved(): PersistedState | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = localStorage.getItem("lms_state");
    return saved ? (JSON.parse(saved) as PersistedState) : null;
  } catch {
    return null;
  }
}

/** 旧ページキー → URL。 パラメータ付きページ (lesson / review 等) はアダプタ内で解決する。 */
const PATH_BY_PAGE: Record<string, string> = {
  dash: "/",
  stages: "/stages",
  "learner-groups": "/groups",
  cert: "/certificates",
  exchange: "/exchange",
  "review-queue": "/review-queue",
  // デイリー復習 (SRS)。 未登録だと fallback でキーが "review" (添削詳細 = flush) に
  // 衝突し、 共通パディングが外れてしまう。
  "daily-review": "/review",
  training: "/training",
  books: "/books",
  articles: "/articles",
  gradebook: "/gradebook",
  // 管理者専用ページは `/admin/*` 配下 (ガードは `_app/admin.tsx` に集約)。
  users: "/admin/users",
  groups: "/admin/groups",
  "admin-articles": "/admin/articles",
  integrations: "/admin/integrations",
  enrollments: "/admin/enrollments",
  audit: "/admin/audit",
  report: "/admin/report",
  settings: "/settings",
};

/** URL → 旧ページキー (Sidebar のアクティブ表示用)。 */
function pageKeyFromPath(path: string): string {
  if (path.startsWith("/stages/")) {
    return path.includes("/lessons/") ? "lesson" : "stage-detail";
  }
  if (path.startsWith("/groups/")) return "learner-groups";
  if (path.startsWith("/books/")) return "books";
  if (path.startsWith("/articles/")) return "articles";
  if (path.startsWith("/admin/groups/")) return "groups";
  if (path.startsWith("/admin/users/")) return "users";
  if (path.startsWith("/reviews/")) return "review";
  if (path.startsWith("/submissions/")) return "submission-result";
  // 一覧 (`/certificates`) と詳細 (`/certificates/$certId`) のどちらも「修了証」。
  if (path === "/certificates" || path.startsWith("/certificates/")) return "cert";
  const hit = Object.entries(PATH_BY_PAGE).find(([, p]) => p === path);
  return hit ? hit[0] : path.replace(/^\//, "") || "dash";
}

/** `/stages/$stageId/...` から stageId を取り出す (無ければ null)。 */
function stageIdFromPath(path: string): string | null {
  const m = path.match(/^\/stages\/([^/]+)/);
  const id = m?.[1];
  return id ? decodeURIComponent(id) : null;
}

function firstLessonId(stage: Stage): string | null {
  // 先頭セクションが空のステージがあるため、 全セクションを横断して最初のレッスンを取る。
  return stage.sections?.flatMap((sec) => sec.lessons).find(Boolean)?.id ?? null;
}

export function AppShell() {
  const navigate = useNavigate();
  const router = useRouter();
  const pathname = useRouterState({
    select: (s) => s.location.pathname,
  });
  // どのルートにも一致しなかった URL (`_app/$` の 404)。
  const isUnknownRoute = useRouterState({
    select: (s) => s.matches.some((m) => m.routeId === "/_app/$"),
  });
  const page = pageKeyFromPath(pathname);

  const backendEnabled = isBackendConfigured();
  const {
    session,
    profile,
    loading: authLoading,
    inviteRequired,
    refreshProfile,
  } = useAuthSession();

  // Lazy init from localStorage so StrictMode's double-effect can't overwrite
  // our restored state with fresh defaults.
  const [authStage, setAuthStage] = useState<AuthStage>(() => {
    const saved = loadSaved()?.stage;
    if (saved === "app" || saved === "login") return saved;
    // 旧デモの tenant-select は廃止。保存されていてもアプリへ進む。
    if (saved === "tenant-select") return "app";
    return "login";
  });
  const [role, setRole] = useState<Role>(() => readSavedRole(loadSaved()?.role));
  const [uiRoleOverride, setUiRoleOverride] = useState<Role | null>(
    () => loadSaved()?.uiRoleOverride ?? null,
  );
  const [lastLocation, setLastLocation] = useState<LastLocation | null>(() =>
    readLastLocation(loadSaved()?.lastLocation),
  );
  // 検索パレット → ステージ管理のハイライト対象。 通常のページ遷移では毎回クリアする。
  // `seq` は「同じステージを続けて選び直した」ことを子に伝えるための版番号。
  const [highlightStage, setHighlightStage] = useState<{
    id: string;
    seq: number;
  } | null>(null);
  const [tweaksVisible, setTweaksVisible] = useState(false);
  // 「選択してから遷移する」旧 API (setCurrentStage → setPage('stage-detail') 等) の
  // 橋渡し。 URL が真実になったため state ではなく ref で十分。
  const selectedStageRef = useRef<Stage | null>(null);
  const reviewIdRef = useRef<string | null>(null);
  const prevRoleRef = useRef<Role | null>(null);

  // バックエンドが設定済みかつ profile を取得済みなら、 そこから role を上書きする。
  // staff は UI だけ受講者シェルへ切り替えられる（認可は profiles.role のまま）。
  const { role: effectiveRole, canSwitchToLearner } = resolveUiRole({
    backendEnabled,
    profileRole: profile?.role,
    uiRoleOverride,
    demoRole: role,
  });

  const effectiveUser: User = useMemo(() => {
    if (backendEnabled) {
      if (profile) {
        return {
          name: profile.display_name,
          email: profile.email ?? "",
          initials: profile.initials ?? profile.display_name.slice(0, 2),
          avatarUrl: profile.avatar_url ?? null,
        };
      }
      // profile 取得前の過渡状態でも fixtures のデモユーザーは出さない。
      const email = session?.user.email ?? "";
      return {
        name: email || "ユーザー",
        email,
        initials: (email || "U").slice(0, 2).toUpperCase(),
      };
    }
    return CURRENT_USER;
  }, [backendEnabled, profile, session]);

  // 受講者は「自分に割り当てられたステージ」(enrollment ベース) を見る。 管理者は
  // 公開ステージ一覧を使う (公開ステージを「探す」用途)。
  // staff が受講者シェルを開いている場合も enrollment ベース (= 受講者と同じ経路)。
  // 受講者画面で確かめたい staff は、ステージ管理の「受講者の画面で確かめる」で自分を受講登録する (前提・割り当てを問わない)。
  const browseStages = useStages(effectiveRole !== "learner");
  const enrolledStages = useEnrolledStages(session?.user.id ?? null, effectiveRole === "learner");
  // DB 由来ステージは progress=0 で届くため、 レッスン進捗ストアから実進捗を導出する。
  const progressMap = useLessonProgressMap();
  const rawStages = effectiveRole === "learner" ? enrolledStages.stages : browseStages.stages;
  const stages = useMemo(
    () => rawStages.map((c) => deriveStageProgress(c, progressMap)),
    [rawStages, progressMap],
  );

  const stageError = effectiveRole === "learner" ? enrolledStages.error : browseStages.error;
  const stagesLoading = effectiveRole === "learner" ? enrolledStages.loading : browseStages.loading;
  // 自己開始 (Phase 3b) で受講登録が増えたときに、いま見ている側の一覧だけを取り直す。
  const refetchStages = effectiveRole === "learner" ? enrolledStages.refetch : browseStages.refetch;
  // 検索 API は staff にすべてのステージ (draft 含む) を返すため、 staff が受講者シェルを
  // 開いているときだけクライアント側で自分のステージに絞る。 受講者は API 側で既に絞られており、
  // ここで絞ると enrollment のロード中 / 取得失敗時に検索結果が空になるので触らない。
  /** 受講者・ロール・受講中のステージ (と完了) が変わったらアイコンを取り直す。 */
  const stageIconRefreshKey = `${session?.user.id ?? ""}|${effectiveRole}|${stages
    .map((stage) => `${stage.id}:${stage.completed ? 1 : 0}`)
    .join(",")}`;
  const scopeSearchToOwnStages = effectiveRole === "learner" && canSwitchToLearner;
  const pendingReviewCount = usePendingReviewCount(effectiveRole === "admin");
  // 人の件数・AI の状態はほかの講師や AI の非同期の結果で変わるので、staff のあいだは取り直す (#34)。
  useSubmissionsAutoRefresh(backendEnabled && effectiveRole === "admin");
  // サイドバーのバッジ件数は固定モック値ではなく実データで出す。
  const myCertificates = useMyCertificates(session?.user.id ?? null, effectiveRole === "learner");
  // 管理者もグループのメンバーなら、受講者の画面に切り替えたときにグループを出す。
  const myGroups = useMyGroups(effectiveRole === "learner" ? (session?.user.id ?? null) : null);
  const bookCapabilities = useBookCapabilities(
    effectiveRole === "learner" && profile?.role === "student" ? (session?.user.id ?? null) : null,
  );
  const stageOffers = useStageOffers(
    backendEnabled && effectiveRole === "learner" && profile ? (session?.user.id ?? null) : null,
    page,
  );
  const { hasStageOffers, refetch: stageOffersRefetch } = stageOffers;
  const learnerNavEnabled = backendEnabled && effectiveRole === "learner" && Boolean(profile);
  const { count: trainingCount, refetch: refetchTrainingCount } = useTrainingCount(
    session?.user.id ?? null,
    learnerNavEnabled,
    pathname,
  );
  const { count: articleUnreadCount } = useArticleUnreadCount(
    session?.user.id ?? null,
    learnerNavEnabled,
    pathname,
  );
  const { count: articleReportCount } = useArticleReportCount(
    session?.user.id ?? null,
    backendEnabled && effectiveRole === "admin" && Boolean(profile),
    pathname,
  );
  const sidebarCounts =
    effectiveRole === "learner"
      ? {
          training: trainingCount?.today_remaining ?? 0,
          articles: articleUnreadCount ?? 0,
          cert: backendEnabled
            ? myCertificates.certificates.length
            : stages.filter((c) => c.completed).length,
        }
      : {
          "review-queue": pendingReviewCount,
          "admin-articles": articleReportCount ?? 0,
        };
  // 通知センター (Issue #25)。 バックエンド未設定 / 未ログイン時はフック内部で空になる。
  // userId を鍵に含め、 ユーザー切替時に前ユーザーの通知が残らないようにする。
  const notifications = useNotifications(session?.user.id ?? null, true);

  // 自動修了後に受講ステージ一覧・修了証・交換一覧を取り直し、完了状態や交換の導線を更新する。
  const enrolledRefetch = enrolledStages.refetch;
  const certificatesRefetch = myCertificates.refetch;
  const onStageCleared = useCallback(() => {
    void enrolledRefetch();
    void certificatesRefetch();
    void stageOffersRefetch();
  }, [enrolledRefetch, certificatesRefetch, stageOffersRefetch]);

  const openSubmissionResult = useCallback(
    (id: string) => {
      void navigate({
        to: "/submissions/$submissionId",
        params: { submissionId: id },
      });
    },
    [navigate],
  );

  const setCurrentStage = useCallback((c: Stage) => {
    selectedStageRef.current = c;
  }, []);
  const onOpenReview = useCallback((id: string) => {
    reviewIdRef.current = id;
  }, []);

  const doLogout = useCallback(async () => {
    reviewIdRef.current = null;
    setUiRoleOverride(null);
    try {
      if (backendEnabled) {
        await authSignOut();
      }
      setAuthStage("login");
      await navigate({ to: "/" });
      toast("ログアウトしました");
    } catch (err) {
      console.error("[logout]", err);
      toast.error("ログアウトに失敗しました");
    }
  }, [backendEnabled, navigate]);

  const switchToLearnerView = useCallback(() => {
    setUiRoleOverride("learner");
    void navigate({ to: "/" });
  }, [navigate]);

  const openStageAsLearner = useCallback(
    (stageId: string) => {
      // 先に受講者へ切り替えると、まだ表示中の /stages が受講者をホームへ送る (<Navigate>) ため、遷移を先に済ませる。
      void navigate({ to: "/stages/$stageId", params: { stageId } }).then(() =>
        setUiRoleOverride("learner"),
      );
    },
    [navigate],
  );

  const openArticleAsLearner = useCallback(
    (articleId: string) => {
      void navigate({ to: "/articles/$articleId", params: { articleId } }).then(() =>
        setUiRoleOverride("learner"),
      );
    },
    [navigate],
  );

  const returnToStaffView = useCallback(() => {
    setUiRoleOverride(null);
    void navigate({ to: "/" });
  }, [navigate]);

  /**
   * 旧ページキー互換の遷移アダプタ。 既存画面コンポーネントの `setPage(key)` を
   * URL 遷移へ変換する。 パラメータ付きページは直前に控えた選択 (ref) や
   * lastLocation / 現在の URL から解決する。
   */
  const setPage = useCallback(
    (key: string) => {
      setHighlightStage(null);
      if (key === "__logout") {
        void doLogout();
        return;
      }
      if (key === "stage-detail") {
        // 戻る/進むで古いステージに戻った直後は ref が別ステージを指しうるため URL を優先する。
        const stageId = stageIdFromPath(pathname) ?? selectedStageRef.current?.id;
        // 決まらなければホーム (スキルツリー) へ。受講者のステージ一覧はツリーへ集約した。
        void navigate(stageId ? { to: "/stages/$stageId", params: { stageId } } : { to: "/" });
        return;
      }
      if (key === "lesson") {
        // サイドバーの「現在のレッスン」。 受講位置 → 選択中ステージ → 先頭ステージの順で解決。
        const target =
          (lastLocation && stages.find((c) => c.id === lastLocation.stageId)) ||
          selectedStageRef.current ||
          stages[0];
        const lessonId =
          (target && lastLocation?.stageId === target.id ? lastLocation.lessonId : null) ??
          (target ? firstLessonId(target) : null);
        if (target && lessonId) {
          void navigate({
            to: "/stages/$stageId/lessons/$lessonId",
            params: { stageId: target.id, lessonId },
          });
        } else {
          void navigate({ to: "/" });
        }
        return;
      }
      if (key === "review") {
        const id = reviewIdRef.current;
        void navigate(
          id
            ? { to: "/reviews/$submissionId", params: { submissionId: id } }
            : { to: "/review-queue" },
        );
        return;
      }
      if (key === "submission-result") {
        // 旧フローでは onOpenSubmission が担う。 直接来た場合はダッシュボードへ。
        void navigate({ to: "/" });
        return;
      }
      void navigate({ to: PATH_BY_PAGE[key] ?? "/" });
    },
    [stages, doLogout, lastLocation, navigate, pathname],
  );

  /**
   * レッスン画面を「指定のレッスンで」開く。 ダッシュボードの「続きから学習」・ シラバスの
   * 行クリック・ 検索パレットの共通導線。 開いた位置は `lastLocation` に控える。
   */
  const openLesson = useCallback(
    (stage: Stage, lessonId: string) => {
      selectedStageRef.current = stage;
      setLastLocation({ stageId: stage.id, lessonId });
      void navigate({
        to: "/stages/$stageId/lessons/$lessonId",
        params: { stageId: stage.id, lessonId },
      });
    },
    [navigate],
  );

  const openLessonThread = (stageId: string, lessonId: string, threadId: string) => {
    void navigate({
      to: "/stages/$stageId/lessons/$lessonId",
      params: { stageId, lessonId },
      search: { thread: threadId },
    });
  };

  /**
   * レッスン画面内での切替 (サイドバー / 次のレッスン) を受講位置と URL へ反映する。
   * replace で履歴を汚さない (戻るでレッスンを 1 つずつ遡らせない)。
   */
  const handleActiveLessonChange = useCallback(
    (stageId: string, lessonId: string) => {
      setLastLocation((prev) =>
        prev?.stageId === stageId && prev.lessonId === lessonId ? prev : { stageId, lessonId },
      );
      const current = router.state.matches.find(
        (match) => match.routeId === "/_app/stages/$stageId/lessons/$lessonId",
      );
      // 同じレッスンの表示通知では、通知リンクの thread を残す。
      if (current?.params.stageId === stageId && current.params.lessonId === lessonId) return;
      void navigate({
        to: "/stages/$stageId/lessons/$lessonId",
        params: { stageId, lessonId },
        search: {},
        replace: true,
      });
    },
    [navigate, router],
  );

  /** 検索パレットのヒットを開く。 受講者は受講画面、 staff はステージ管理画面へ。 */
  const handleSearchSelect = (result: SearchResult) => {
    if (effectiveRole === "learner") {
      const target = stages.find((c) => c.id === result.stage_id);
      if (!target) {
        toast.error("このステージは現在受講対象に含まれていません");
        return;
      }
      if (result.kind === "lesson") {
        openLesson(target, result.id);
        return;
      }
      selectedStageRef.current = target;
      void navigate({
        to: "/stages/$stageId",
        params: { stageId: target.id },
      });
      return;
    }
    // 管理者はステージ管理の盤面へ寄せる。
    setHighlightStage((prev) => ({
      id: result.stage_id,
      seq: (prev?.seq ?? 0) + 1,
    }));
    void navigate({ to: "/stages" });
  };

  // 未ログインで開いた保護 URL (共有リンク等) を控える。 Google OAuth は固定で
  // /auth/callback に戻るため、 AuthCallback がこれを読んで元の URL へ復元する。
  useEffect(() => {
    // 404 の URL を復帰先に残すとログイン直後にまた 404 を踏むので除外する。
    if (backendEnabled && !authLoading && !session && pathname !== "/" && !isUnknownRoute) {
      sessionStorage.setItem(POST_LOGIN_REDIRECT_KEY, pathname + window.location.search);
    }
  }, [backendEnabled, authLoading, session, pathname, isUnknownRoute]);

  // ロール切替時のみ添削対象をクリア
  useEffect(() => {
    const prev = prevRoleRef.current;
    if (prev && prev !== role) {
      reviewIdRef.current = null;
    }
    prevRoleRef.current = role;
  }, [role]);

  useEffect(() => {
    localStorage.setItem(
      "lms_state",
      JSON.stringify({
        stage: authStage,
        role,
        lastLocation,
        uiRoleOverride,
      }),
    );
  }, [authStage, role, lastLocation, uiRoleOverride]);

  // レッスン進捗のサーバ同期 (Issue #21): バックエンド + profile が揃った時のみ有効化。
  // 未設定 / ログアウト時は null を渡して同期を停止し、 localStorage のみで動作させる。
  useEffect(() => {
    if (backendEnabled && session && profile) {
      configureRemoteSync({
        userId: session.user.id,
      });
    } else {
      configureRemoteSync(null);
    }
  }, [backendEnabled, session, profile]);

  // Backtick toggle for tweaks panel
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      const inField = tag === "INPUT" || tag === "TEXTAREA" || Boolean(target?.isContentEditable);
      if (inField) return;
      if (e.key === "`") {
        e.preventDefault();
        setTweaksVisible((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // ----- 認証/オンボーディングの分岐 -----

  if (backendEnabled) {
    if (authLoading) {
      return <PageSkeleton label="セッション復元中" />;
    }
    if (!session) {
      return <LoginScreen />;
    }
    if (inviteRequired) {
      return (
        <InviteRequiredScreen
          email={session.user.email ?? ""}
          onSignOut={() =>
            void authSignOut().catch((err: unknown) =>
              toast.error(err instanceof Error ? err.message : "ログアウトに失敗しました"),
            )
          }
        />
      );
    }
    // backendEnabled + session (+ profile or transient null): アプリへ進む (authStage 関係なし)
  } else {
    // 既存の fixtures フロー (バックエンド未設定時)
    if (authStage === "login") {
      return (
        <LoginScreen
          onMockLogin={() => {
            setAuthStage("app");
            void navigate({ to: "/" });
          }}
        />
      );
    }
  }

  // 受講者のホームと、管理者のステージ管理はスキルツリーの盤面そのもの
  // (Card も余白も持たない)。
  const isFlush =
    page === "lesson" ||
    page === "review" ||
    (page === "dash" && effectiveRole === "learner") ||
    (page === "stages" && effectiveRole !== "learner");

  const shellValue: AppShellValue = {
    role: effectiveRole,
    setPage,
    stages,
    setCurrentStage,
    onOpenLesson: openLesson,
    onActiveLessonChange: handleActiveLessonChange,
    currentUserId: session?.user.id ?? null,
    backendEnabled,
    myGroups,
    bookCapabilities,
    stageOffers,
    trainingCount,
    refetchTrainingCount,
    onOpenReview,
    studentName: effectiveUser.name,
    studentInitials: effectiveUser.initials,
    stagesError: stageError,
    stagesLoading,
    refetchStages,
    onOpenSubmission: openSubmissionResult,
    profileRole: profile?.role,
    profile,
    onProfileUpdated: refreshProfile,
    highlightStage,
    openStageAsLearner,
    openArticleAsLearner,
  };

  return (
    <>
      {/* サイドバーは lg 未満ではドロワー、 lg 以上では常設カラムとして出る。
          既定は畳んだ状態 (本文を全幅で使う) で、 開閉はブラウザに記憶される。 */}
      {/* ステージアイコンはアプリ全体で 1 回取り、どの画面の StageIcon でも使う。 */}
      <StageIconProvider
        refreshKey={stageIconRefreshKey}
        enabled={Boolean(session) && !stagesLoading}
        loadIcons={effectiveRole === "admin" ? getStaffSkillMapIcons : getSkillMapIcons}
      >
        <SidebarProvider defaultOpen={false}>
          <AppSidebar
            role={effectiveRole}
            page={page}
            setPage={setPage}
            user={effectiveUser}
            counts={sidebarCounts}
            hasLearnerGroups={myGroups.status === "ready" && myGroups.groups.length > 0}
            hasBooks={bookCapabilities.enabled}
            hasStageOffers={hasStageOffers}
            hasTraining={Boolean(
              trainingCount && trainingCount.training_total + trainingCount.mastered_total > 0,
            )}
            profileRole={profile?.role}
            canSwitchToLearner={canSwitchToLearner}
            onSwitchToLearner={switchToLearnerView}
            onReturnToStaff={returnToStaffView}
          />
          <SidebarInset>
            <Topbar
              onSearchSelect={handleSearchSelect}
              searchStageIds={scopeSearchToOwnStages ? new Set(stages.map((c) => c.id)) : null}
              notify={{
                role: effectiveRole,
                notifications: notifications.notifications,
                unreadCount: notifications.unreadCount,
                loading: notifications.loading,
                onMarkRead: (id) => void notifications.markRead(id),
                onMarkAllRead: () => void notifications.markAllRead(),
                onAfterCreateAnnouncement: () => void notifications.refetch(),
                stages: browseStages.stages,
                onOpenSubmission: openSubmissionResult,
                onOpenLessonThread: openLessonThread,
                onOpenProblemLesson: (stageId, lessonId) => {
                  void navigate({
                    to: "/stages/$stageId/lessons/$lessonId",
                    params: { stageId, lessonId },
                  });
                },
              }}
            />
            <div
              className={
                isFlush
                  ? "flex-1 min-w-0"
                  : page === "books" || page === "admin-articles"
                    ? "grid p-4 sm:p-7 flex-1 min-w-0 overflow-x-clip"
                    : pathname.startsWith("/groups/")
                      ? "p-4 sm:p-7 flex-1 min-w-0 overflow-x-clip"
                      : "p-4 sm:p-7 flex-1 min-w-0 overflow-x-hidden"
              }
            >
              <AppShellContext.Provider value={shellValue}>
                <Outlet />
              </AppShellContext.Provider>
            </div>
          </SidebarInset>
        </SidebarProvider>
      </StageIconProvider>

      {backendEnabled ? <DevModeFab /> : null}

      {/* ステージクリアの祝福 (進捗同期 / 小テスト合格のレスポンスから届く)。
          クリアが起きるのは受講者の学習フローだけなので受講者シェルにだけ置く。
          クリア = enrollment completed + 修了証発行なので、受講ステージ一覧と
          修了証 (サイドバーのバッジ件数) をその場で取り直す。 */}
      {backendEnabled && effectiveRole === "learner" ? (
        <StageClearDialog onCleared={onStageCleared} />
      ) : null}

      {/* Tweaks panel — backtick toggle.
          バックエンド設定時は profile が真実なので、 fixtures-flow tweaks は dev only として残す。 */}
      {tweaksVisible && !backendEnabled ? (
        <TweaksPanel
          role={role}
          onRole={(r) => {
            setRole(r);
            void navigate({ to: "/" });
          }}
        />
      ) : null}
    </>
  );
}

function NotFoundNotice({
  title,
  description,
  backLabel,
  onBack,
}: {
  title: string;
  description: string;
  backLabel: string;
  onBack: () => void;
}) {
  return (
    <div className="max-w-md mx-auto mt-16 text-center">
      <div className="text-[15px] font-semibold mb-2">{title}</div>
      <div className="text-[12.5px] text-ink-3 mb-4">{description}</div>
      <button
        type="button"
        className="text-[12.5px] text-brand underline underline-offset-2"
        onClick={onBack}
      >
        {backLabel}
      </button>
    </div>
  );
}

/** URL の stageId が受講対象に見つからないとき (削除 / 受講解除 / 共有リンク切れ)。 */
export function StageNotFoundNotice({ setPage }: { setPage: (p: string) => void }) {
  return (
    <NotFoundNotice
      title="ステージが見つかりません"
      description="このステージは削除されたか、 現在の受講対象に含まれていません。"
      backLabel="ステージ一覧に戻る"
      onBack={() => setPage("dash")}
    />
  );
}

/** URL の lessonId がステージ内に見つからないとき (削除 / 共有リンク切れ)。 */
export function LessonNotFoundNotice({ setPage }: { setPage: (p: string) => void }) {
  return (
    <NotFoundNotice
      title="教材が見つかりません"
      description="この教材は削除されたか、ステージの構成が変更された可能性があります。"
      backLabel="ステージ詳細に戻る"
      onBack={() => setPage("stage-detail")}
    />
  );
}

export function EmptyStagesNotice({ setPage }: { setPage: (p: string) => void }) {
  return (
    <div className="max-w-md mx-auto mt-16 text-center">
      <div className="text-[15px] font-semibold mb-2">受講可能なステージがありません</div>
      <div className="text-[12.5px] text-ink-3 mb-4">
        現在公開中のステージはありません。 管理者がステージを公開するまでお待ちください。
      </div>
      <button
        type="button"
        className="text-[12.5px] text-brand underline underline-offset-2"
        onClick={() => setPage("dash")}
      >
        ステージ一覧に戻る
      </button>
    </div>
  );
}
