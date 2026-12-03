import { DISPLAY_NAME } from "@stella/shared/brand/display";
import { exchangeVscodeLink } from "@stella/shared/vscode/auth-exchange";
import * as vscode from "vscode";
import { AuthExpiredError, apiSession, initApi } from "./api.js";
import { AuthStore, disposeAuthEvents, onDidChangeAuth } from "./auth.js";
import { setUrlDefaultsForMode, stellaUrl } from "./config.js";
import { findNextLesson, resolveLessonForExercise } from "./catalog-progress.js";
import {
  findCachedLesson,
  findCachedLessonContext,
  getCachedCatalog,
  loadCatalog,
  type CatalogLesson,
} from "./catalog.js";
import {
  PENDING_LESSON_KEY,
  consumePendingOnSuccess,
  isExtensionUriPath,
  loadLessonForUri,
  parseLinkCode,
  parsePendingLesson,
  readPendingLesson,
  requireDeepLinkedLesson,
  shouldResumeAfterLink,
  type PendingLesson,
} from "./deep-link.js";
import {
  canEscalate,
  canSubmitExercise,
  clearEscalationAttempt,
  escalateToInstructor,
  rememberEscalationAttempt,
  submitPassedExercise,
} from "./escalate.js";
import { openExercisePanel } from "./exercise-panel.js";
import {
  formatGradeMessage,
  gradeActiveExercise,
  resolveActiveAssignmentId,
  type GradeRun,
} from "./grader.js";
import type { ExecutionResult } from "./grader-protocol.js";
import { initGraderHost } from "./grader-host.js";
import { registerTaskCodeLens } from "./task-code-lens.js";
import { registerTaskCommands } from "./task-commands.js";
import { registerTaskDiagnostics } from "./task-diagnostics.js";
import { registerTaskReviewPanel } from "./task-review-panel.js";
import { cancelTaskPreparations } from "./task-prepare.js";
import { registerTaskStatus } from "./task-status.js";
import { registerTaskTests } from "./task-tests.js";
import { setTaskBundleExtensionVersion } from "./task-bundle-url.js";
import { openDistributedTask, registerTaskOpening } from "./open-task.js";
import { showSubmissionForm } from "./submission-form.js";
import type { SubmissionDraft } from "./submission-form-view.js";
import {
  openLessonNode,
  refreshLearningSidebar,
  registerLearningSidebar,
  toLessonNode,
  type LessonNode,
} from "./tree.js";
import {
  getActiveExercise,
  getAssignmentForGrading,
  openLessonCode,
  resetExercise,
} from "./workspace.js";

function findCachedLessonForNode(node: LessonNode): CatalogLesson | undefined {
  return findCachedLesson(node.stageId, node.id);
}

/**
 * 課題 id からレッスンを引く。
 *
 * 採点は非同期なので、 走っている間に利用者が別の課題へエディタを移すことがある。
 * 「今アクティブな課題」ではなく **採点した課題** で引かないと、 引き継ぎが別の
 * レッスン / ステージの下に保存されてしまう。
 */
async function resolveLessonForAssignment(
  assignmentId: string | undefined,
): Promise<CatalogLesson | undefined> {
  if (!assignmentId) {
    return undefined;
  }
  const active = getActiveExercise();
  const fromCache = resolveLessonForExercise(assignmentId, active, getCachedCatalog());
  if (fromCache) {
    return fromCache;
  }
  const catalog = await loadCatalog();
  return resolveLessonForExercise(assignmentId, active, catalog);
}

/**
 * 採点結果を提出・講師への引き継ぎ用に控える。
 */
function rememberGradeRun(run: GradeRun, lesson: CatalogLesson | undefined): void {
  if (!lesson) {
    clearEscalationAttempt();
    return;
  }
  const context = findCachedLessonContext(lesson.stageId, lesson.id);
  rememberEscalationAttempt({
    assignment: run.assignment,
    files: run.files,
    result: run.result,
    stageId: lesson.stageId,
    stageTitle: context?.stageTitle ?? "ステージ",
    lessonId: lesson.id,
    sectionTitle: context?.sectionTitle ?? null,
  });
}

async function showExerciseForLesson(
  lesson: CatalogLesson,
  result?: ExecutionResult,
): Promise<void> {
  const assignmentId = lesson.assignmentId;
  if (!assignmentId) {
    return;
  }
  const assignment = await getAssignmentForGrading(assignmentId);
  const next = findNextLesson(getCachedCatalog(), lesson.stageId, lesson.id);
  openExercisePanel({
    assignmentTitle: assignment.title,
    description: assignment.description,
    stageId: lesson.stageId,
    lessonId: lesson.id,
    assignmentId,
    canEscalate: canEscalate(assignmentId),
    canSubmit: canSubmitExercise(assignmentId),
    ...(result ? { result } : {}),
    ...(next
      ? { nextLesson: { stageId: next.stageId, lessonId: next.id, title: next.title } }
      : {}),
    alreadyCleared: lesson.completed || result?.evaluation.cleared === true,
  });
}

/**
 * 接続専用ページは持たない。 接続は Web のコードレッスンの「VS Code で開く」から始まり、
 * そのボタンが接続コードを載せた lesson URI を開く。 未接続で来た時は開きたいレッスン
 * (分かる場合) の Web ページへ送り返して、 同じボタンを押してもらう。
 */
async function openWebForConnect(target?: PendingLesson): Promise<void> {
  const web = stellaUrl("webUrl");
  const path = target ? `/stages/${target.stageId}/lessons/${target.lessonId}` : "/stages";
  void vscode.window.showInformationMessage(
    `${DISPLAY_NAME} に接続していません。Web の課題一覧か、コード課題がある教材で「VS Code で開く」を押してください`,
  );
  await vscode.env.openExternal(vscode.Uri.parse(`${web}${path}`));
}

async function openDeepLinkedLesson(stageId: string, lessonId: string): Promise<void> {
  const lesson = requireDeepLinkedLesson(
    await loadLessonForUri(stageId, lessonId, loadCatalog, findCachedLesson),
  );
  openLessonNode(toLessonNode(lesson));
}

async function resumePendingLesson(context: vscode.ExtensionContext): Promise<void> {
  const leftover = await consumePendingOnSuccess(
    readPendingLesson(context.globalState.get(PENDING_LESSON_KEY)),
    async (pending) => {
      await openDeepLinkedLesson(pending.stageId, pending.lessonId);
    },
  );
  await context.globalState.update(PENDING_LESSON_KEY, leftover);
}

async function handleLessonUri(
  uri: vscode.Uri,
  auth: AuthStore,
  context: vscode.ExtensionContext,
): Promise<void> {
  const pending = parsePendingLesson(uri.query);
  if (!pending) {
    void vscode.window.showInformationMessage("教材の指定がありません");
    return;
  }

  // lesson URI が接続コードを連れてきたら、 先に JWT 交換まで済ませる。 これで Web の
  // 「VS Code で開く」1 クリックが 接続 → レッスン表示 まで通る。
  const code = parseLinkCode(uri.query);
  if (code) {
    await linkFromLessonUri(code, auth);
  }

  const token = await auth.getToken();
  if (!token) {
    await context.globalState.update(PENDING_LESSON_KEY, pending);
    await openWebForConnect(pending);
    return;
  }

  try {
    await openDeepLinkedLesson(pending.stageId, pending.lessonId);
    await context.globalState.update(PENDING_LESSON_KEY, undefined);
  } catch (err) {
    if (err instanceof AuthExpiredError) {
      await context.globalState.update(PENDING_LESSON_KEY, pending);
      await openWebForConnect(pending);
      return;
    }
    const message = err instanceof Error ? err.message : String(err);
    void vscode.window.showErrorMessage(message);
  }
}

/** 成功したら undefined。 失敗の見せ方は呼び出し側の状況で変わるので、 ここでは通知しない。 */
async function exchangeLinkCode(code: string, auth: AuthStore): Promise<Error | undefined> {
  try {
    const token = await exchangeVscodeLink(stellaUrl("serverUrl"), code, fetch);
    await auth.setToken(token);
    return undefined;
  } catch (err) {
    return err instanceof Error ? err : new Error(String(err));
  }
}

/**
 * lesson URI に載ってきた接続コードを使う。 接続済みの利用者には毎回の再交換を見せない
 * ため、 未接続だった時だけ結果を通知する (使用済みコードでの失敗も同様に黙って捨てる)。
 */
async function linkFromLessonUri(code: string, auth: AuthStore): Promise<void> {
  const wasConnected = (await auth.getToken()) !== null;
  const failure = await exchangeLinkCode(code, auth);
  if (wasConnected) {
    return;
  }
  if (failure) {
    void vscode.window.showErrorMessage(failure.message);
    return;
  }
  void vscode.window.showInformationMessage(`${DISPLAY_NAME} に接続しました`);
}

/** 旧クライアント (接続専用ページ) からの `/link` URI 用。 */
async function handleLinkUri(uri: vscode.Uri, auth: AuthStore): Promise<boolean> {
  const code = parseLinkCode(uri.query);
  if (!code) {
    void vscode.window.showInformationMessage("接続コードがありません");
    return false;
  }
  const failure = await exchangeLinkCode(code, auth);
  if (failure) {
    void vscode.window.showErrorMessage(failure.message);
    return false;
  }
  void vscode.window.showInformationMessage(`${DISPLAY_NAME} に接続しました`);
  return true;
}

/**
 * 新形式の課題を準備して開く (Web の「VS Code で開く」と同じ。接続コードは使わない)。
 * サイドバーの課題文・問題レッスンから来る。未接続・期限切れなら Web へ送り、接続し直してもらう。
 */
async function openTaskFromSidebar(
  context: vscode.ExtensionContext,
  taskId: unknown,
  problemId?: unknown,
): Promise<void> {
  if (typeof taskId !== "string" || !taskId) {
    void vscode.window.showInformationMessage("課題をサイドバーから選んでください");
    return;
  }
  try {
    await openDistributedTask(
      context,
      taskId,
      typeof problemId === "string" ? problemId : undefined,
    );
  } catch (err) {
    if (err instanceof AuthExpiredError) {
      await openWebForConnect();
      return;
    }
    void vscode.window.showErrorMessage(err instanceof Error ? err.message : String(err));
  }
}

async function handleExtensionUri(
  uri: vscode.Uri,
  auth: AuthStore,
  context: vscode.ExtensionContext,
): Promise<void> {
  if (isExtensionUriPath(uri.path, "task")) {
    try {
      const q = new URLSearchParams(uri.query);
      const code = q.get("code");
      if (code) await linkFromLessonUri(code, auth);
      const taskId = q.get("taskId");
      if (!taskId) throw new Error("課題 ID がありません");
      if (!(await auth.getToken())) {
        await openWebForConnect();
        return;
      }
      const problem = q.get("problem");
      if (problem) await openDistributedTask(context, taskId, problem);
      else await openDistributedTask(context, taskId);
    } catch (err) {
      if (err instanceof AuthExpiredError) {
        await openWebForConnect();
        return;
      }
      void vscode.window.showErrorMessage(err instanceof Error ? err.message : String(err));
    }
    return;
  }
  if (isExtensionUriPath(uri.path, "link")) {
    const linked = await handleLinkUri(uri, auth);
    if (shouldResumeAfterLink(linked)) {
      try {
        await resumePendingLesson(context);
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        void vscode.window.showErrorMessage(message);
      }
    }
    return;
  }
  if (isExtensionUriPath(uri.path, "lesson")) {
    await handleLessonUri(uri, auth, context);
  }
}

export function activate(context: vscode.ExtensionContext): void {
  // 入れた拡張は本番へ、F5 の開発ホストとテストはローカルへつなぐ (ユーザー設定が優先)。
  setUrlDefaultsForMode(context.extensionMode);
  const auth = new AuthStore(context.secrets);
  initApi(auth, () => stellaUrl("serverUrl"));
  setTaskBundleExtensionVersion(context.extension?.packageJSON?.version);
  // 別のウィンドウでの接続・切断も、このウィンドウの接続の切り替えとして扱う (#36)。
  context.subscriptions.push(auth.watchExternalChanges());
  const grader = initGraderHost(context.extensionUri);
  registerLearningSidebar(context, auth);
  registerTaskCommands(context, auth);
  registerTaskCodeLens(context);
  registerTaskDiagnostics(context);
  registerTaskTests(context);
  // 課題のレビュー結果を表示するパネル。
  registerTaskReviewPanel(context);
  // 開いている課題の「課題を確認する」「課題文」をステータスバーとエディターの右上に出す。
  registerTaskStatus(context);
  // 学習フォルダーを開いて読み込み直したウィンドウでは、ここで控えた課題文を開く。
  registerTaskOpening(context);

  context.subscriptions.push(
    { dispose: disposeAuthEvents },
    // 接続 / 切断で採点の控えを捨てる。 同じ VS Code に別の受講者が接続したとき、
    // 前の受講者のコードと採点結果を新しい JWT で提出できてしまうのを防ぐ。
    onDidChangeAuth(() => {
      clearEscalationAttempt();
    }),
    { dispose: () => grader.dispose() },
    vscode.window.registerUriHandler({
      handleUri(uri: vscode.Uri): void {
        void handleExtensionUri(uri, auth, context);
      },
    }),
    vscode.commands.registerCommand("stella.connect", async () => {
      await openWebForConnect();
    }),
    vscode.commands.registerCommand("stella.disconnect", async () => {
      await auth.clear();
    }),
    vscode.commands.registerCommand("stella.refresh", () => {
      refreshLearningSidebar({ showLoading: true });
    }),
    vscode.commands.registerCommand("stella.openTask", (taskId?: unknown, problemId?: unknown) =>
      openTaskFromSidebar(context, taskId, problemId),
    ),
    vscode.commands.registerCommand(
      "stella.openInWeb",
      async (stageId?: string, lessonId?: string) => {
        const web = stellaUrl("webUrl");
        const path =
          typeof stageId === "string" && typeof lessonId === "string"
            ? `/stages/${stageId}/lessons/${lessonId}`
            : "";
        await vscode.env.openExternal(vscode.Uri.parse(`${web}${path}`));
      },
    ),
    vscode.commands.registerCommand("stella.grade", async () => {
      try {
        const run = await gradeActiveExercise();
        const result = run.result;
        const lesson = await resolveLessonForAssignment(run.assignment.id);
        rememberGradeRun(run, lesson);
        if (lesson) {
          await showExerciseForLesson(lesson, result);
        }
        const message = formatGradeMessage(result);
        if (result.evaluation.cleared) {
          if (!lesson) {
            void vscode.window.showErrorMessage(
              "教材を特定できないため、進捗を記録できませんでした",
            );
            return;
          }
          void vscode.window.showInformationMessage(
            `${message}。パネルの「提出」からレビューを受けてください。レビューに合格すると完了します`,
          );
        } else {
          void vscode.window.showWarningMessage(message);
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        void vscode.window.showErrorMessage(message);
      }
    }),
    vscode.commands.registerCommand("stella.submitExercise", async (assignmentId?: string) => {
      const target = typeof assignmentId === "string" ? assignmentId : resolveActiveAssignmentId();
      if (!canSubmitExercise(target) || !target) {
        void vscode.window.showInformationMessage("先に課題の確認を通してください");
        return;
      }
      const draftKey = `stella.submissionDraft.${target}`;
      const session = apiSession();
      const lesson = resolveLessonForExercise(target, getActiveExercise(), getCachedCatalog());
      showSubmissionForm(
        {
          key: target,
          title: lesson?.title || "課題の振り返り",
          mode: "submit",
          initial: context.workspaceState.get<SubmissionDraft>(draftKey),
        },
        {
          save: async (draft) => {
            await context.workspaceState.update(draftKey, draft);
          },
          submit: async (draft) => {
            const attempt = await submitPassedExercise(target, draft.explanation, session);
            await context.workspaceState.update(draftKey, undefined);
            void vscode.window.showInformationMessage(
              `提出しました (${attempt} 回目)。レビューされると Web に通知が届きます`,
            );
          },
        },
      );
    }),
    vscode.commands.registerCommand(
      "stella.escalateToInstructor",
      async (assignmentId?: string) => {
        const target =
          typeof assignmentId === "string" ? assignmentId : resolveActiveAssignmentId();
        if (!target) {
          void vscode.window.showInformationMessage("課題フォルダを開いてください");
          return;
        }
        try {
          const attempt = await escalateToInstructor(target);
          void vscode.window.showInformationMessage(
            `管理者に引き継ぎました (${attempt} 回目)。レビューが完了すると Web に通知が届きます`,
          );
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err);
          void vscode.window.showErrorMessage(message);
        }
      },
    ),
    vscode.commands.registerCommand("stella.resetExercise", async () => {
      const assignmentId = resolveActiveAssignmentId();
      if (!assignmentId) {
        void vscode.window.showInformationMessage("課題フォルダを開いてください");
        return;
      }
      try {
        const assignment = await getAssignmentForGrading(assignmentId);
        await resetExercise(assignment);
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        void vscode.window.showErrorMessage(message);
      }
    }),
    vscode.commands.registerCommand(
      "stella.openNextLesson",
      (stageId?: string, lessonId?: string) => {
        if (typeof stageId !== "string" || typeof lessonId !== "string") {
          return;
        }
        const next = findNextLesson(getCachedCatalog(), stageId, lessonId);
        if (!next) {
          void vscode.window.showInformationMessage("次の教材はありません");
          return;
        }
        openLessonNode(toLessonNode(next));
      },
    ),
    vscode.commands.registerCommand("stella.openLessonCode", async (node?: LessonNode) => {
      if (!node?.id) {
        void vscode.window.showInformationMessage("教材をサイドバーから選んでください");
        return;
      }
      try {
        await openLessonCode(node);
        const lesson = findCachedLessonForNode(node) ?? {
          id: node.id,
          stageId: node.stageId,
          title: node.title,
          type: node.lessonType,
          completed: node.completed,
          ...(node.assignmentId ? { assignmentId: node.assignmentId } : {}),
        };
        await showExerciseForLesson(lesson);
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        void vscode.window.showErrorMessage(message);
      }
    }),
  );
}

export function deactivate(): void {
  cancelTaskPreparations();
}
