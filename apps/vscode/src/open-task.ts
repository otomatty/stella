/**
 * LMS から課題を受け取り、学習フォルダーに準備して開く (07 §4.4)。
 *
 * - Web の「VS Code で開く」(接続コード付きの task URI) → openDistributedTask
 * - STELLA: 固定した開始点から始める → 前の実装が壊れていて進めないとき (01 §4)
 * - STELLA: 学習フォルダーを選ぶ → 学習フォルダーの場所を変える
 *
 * 学習フォルダーはウィンドウの唯一のフォルダーとして開く。ワークスペースへフォルダーを
 * 足すと無題のマルチルートになるため。フォルダーを開くと、ウィンドウが読み込み直される
 * (拡張も起動し直す) か、学習フォルダーをすでに開いている別のウィンドウへ切り替わる。
 * どちらでも課題文を開けるよう、開く課題を控え (pending-task-open.ts)、学習フォルダーの
 * ウィンドウが起動したとき・前面に来たときに受け取る。このウィンドウが学習フォルダーだけを
 * 開いていれば、読み込み直さずにそのまま課題文を開く。
 *
 * 課題を開いた画面は 2 列: 左に編集するファイル (`submit.files` に当たるファイル)、右に
 * 課題文のパネル (先頭に「進め方」)。問題つきの課題は、リンクで指定した問題か、次の未提出の
 * 問題のファイルを左に開く。課題文の README.md はテキストとしては開かない
 * (同じ課題文がタブに 2 つ並ぶと、どれを読めばよいか分からなくなるため)。
 */

import { lstat } from "node:fs/promises";
import path from "node:path";
import {
  parsePublicTaskBundle,
  type TaskBundle,
  type TaskBundleResponse,
} from "@stella/shared/tasks/catalog";
import * as vscode from "vscode";
import { apiRequest } from "./api.js";
import { suggestOxlintExtension } from "./oxlint-extension.js";
import { savePendingTaskOpen, takePendingTaskOpen } from "./pending-task-open.js";
import { findTaskRoot, loadTask } from "./runner/run-task.js";
import { installTask, TaskInstallConflict, type TaskVariant } from "./task-distribution.js";
import { resolveFileInRoot } from "./runner/files.js";
import { taskBundleUrl, taskFixedStartUrl, taskRevisionFilesUrl } from "./task-bundle-url.js";
import { OPEN_FILES_LIMIT, opensAsText, resolveEditFiles } from "./task-guide.js";
import { isCompactTaskLayout } from "./task-panel.js";
import { holdTaskPreparation, startTaskPreparation, stopTaskPreparation } from "./task-prepare.js";
import { problemFileToOpen, type ProblemState } from "./task-problems.js";
import {
  requireSavedTaskDocuments,
  requireSavedTaskFile,
  loadTaskProblems,
} from "./task-update-guard.js";
import { readDistribution } from "./task-submission.js";
import { resolveTrainingRoot, samePath } from "./training-folder.js";

type StateStore = Pick<vscode.Memento, "get" | "update">;

/** 課題を開く処理が使う保存先。学習フォルダーの場所は globalState、開く課題の控えはファイル。 */
interface TaskOpenStore {
  state: StateStore;
  /** 課題の控えと共有の道具を置くフォルダー (globalStorageUri)。 */
  storageDir: string;
  extensionPath: string;
}

type TaskOpenContext = Pick<
  vscode.ExtensionContext,
  "globalState" | "globalStorageUri" | "extensionPath"
>;

function storeOf(context: TaskOpenContext): TaskOpenStore {
  return {
    state: context.globalState,
    storageDir: context.globalStorageUri.fsPath,
    extensionPath: context.extensionPath,
  };
}

let output: vscode.OutputChannel | undefined;
function preparationLog(): vscode.OutputChannel {
  output ??= vscode.window.createOutputChannel("STELLA 課題の準備");
  return output;
}

function isInside(dir: string, target: string): boolean {
  const rel = path.relative(dir, target);
  return rel === "" || (rel !== ".." && !rel.startsWith(`..${path.sep}`) && !path.isAbsolute(rel));
}

/**
 * このウィンドウが学習フォルダーだけを開いているか。祖先 (ホームなど)・ステージのフォルダー・
 * 学習フォルダーを含むマルチルートは違う — 学習フォルダーを唯一のフォルダーにするため。
 */
export async function windowIsTrainingRoot(
  folders: readonly string[],
  trainingRoot: string,
): Promise<boolean> {
  return folders.length === 1 && (await samePath(folders[0], trainingRoot));
}

function workspaceFolders(): string[] {
  return (vscode.workspace.workspaceFolders ?? []).map((folder) => folder.uri.fsPath);
}

async function isPlainFile(file: string): Promise<boolean> {
  try {
    return (await lstat(file)).isFile();
  } catch {
    return false;
  }
}

/**
 * 課題フォルダーで最初に開くファイル (課題フォルダーからの相対パス)。画像などテキストで
 * 開けないファイルは除く (課題文のリンクからは開ける)。定義を読めなければ無し。
 */
/**
 * 開く問題のソース。指定したファイルが手元にあれば、サーバーでロック中でもそれを開く。
 * まだ書き出せていないときは、手元にある問題のソースから代わりを選ぶ。
 */
async function problemSourceOnDisk(
  taskRoot: string,
  states: readonly ProblemState[],
  requested?: string,
): Promise<string | undefined> {
  const ordered = [
    problemFileToOpen(states, requested),
    ...states.filter((state) => state.status !== "submitted").map((state) => state.source),
    ...states.map((state) => state.source),
  ];
  const seen = new Set<string>();
  for (const rel of ordered) {
    if (!rel || seen.has(rel) || !opensAsText(rel)) continue;
    seen.add(rel);
    if (await isPlainFile(path.join(taskRoot, rel))) return rel;
  }
  return undefined;
}

async function filesToOpen(
  taskRoot: string,
  trainingRoot: string | undefined,
  requestedProblem?: string,
): Promise<string[]> {
  const loaded = await loadTask(taskRoot);
  if (!loaded.ok) return [];
  if (loaded.manifest.problems?.length) {
    const { states, releaseError } = await loadTaskProblems(taskRoot, loaded.manifest, {
      trainingRoot,
    });
    const invalid =
      loaded.manifest.problemSteps &&
      requestedProblem &&
      !loaded.manifest.problems.some(({ id }) => id === requestedProblem);
    if (invalid) void vscode.window.showWarningMessage("この課題の問題ではありません");
    else if (releaseError) void vscode.window.showWarningMessage(releaseError);
    const requested = loaded.manifest.problemSteps ? requestedProblem : undefined;
    const file = loaded.manifest.problemSteps
      ? await problemSourceOnDisk(taskRoot, states, requested)
      : problemFileToOpen(states, requested);
    return file && opensAsText(file) ? [file] : [];
  }
  const { files } = await resolveEditFiles(taskRoot, loaded.manifest);
  return files.filter(opensAsText).slice(0, OPEN_FILES_LIMIT);
}

/**
 * 課題フォルダーの中の通常のファイルを左の列に開く。開けなければ (消えた・リンクに
 * 差し替えられた・テキストでない) undefined を返し、課題文の表示は止めない。
 */
async function openInLeftColumn(taskRoot: string, rel: string): Promise<vscode.Uri | undefined> {
  try {
    const file = vscode.Uri.file(await resolveFileInRoot(taskRoot, rel));
    await vscode.window.showTextDocument(await vscode.workspace.openTextDocument(file), {
      viewColumn: vscode.ViewColumn.One,
      preview: false,
    });
    return file;
  } catch {
    return undefined;
  }
}

/**
 * 編集するファイルを 1 列目に開き、最初のファイルにフォーカスを置く。
 * 課題文のパネル (進め方つき) の配置は task-panel が決める。
 */
async function showTaskWorkspace(
  store: TaskOpenStore,
  taskRoot: string,
  trainingRoot: string | undefined,
  problem?: string,
): Promise<void> {
  const loaded = await loadTask(taskRoot);
  const hasProblems = loaded.ok && (loaded.manifest.problems?.length ?? 0) > 0;
  if (!hasProblems && !(await isPlainFile(path.join(taskRoot, "README.md")))) {
    // 課題文が消えた・壊れた課題フォルダー (「今のフォルダーを開く」から来る) は、
    // 開けない README の代わりに課題フォルダーをエクスプローラーで示す。
    await vscode.commands.executeCommand("revealInExplorer", vscode.Uri.file(taskRoot)).then(
      () => undefined,
      () => undefined,
    );
    void vscode.window.showInformationMessage(
      `課題文 (README.md) が見つからないため、課題フォルダーを表示しました: ${taskRoot}`,
    );
    return;
  }
  const rels = await filesToOpen(taskRoot, trainingRoot, problem);
  const receipt = await readDistribution(taskRoot).catch(() => undefined);
  if (receipt) await vscode.commands.executeCommand("stella.revealTask", receipt.taskId);
  const opened: string[] = [];
  for (const rel of rels) if (await openInLeftColumn(taskRoot, rel)) opened.push(rel);
  // 複数のファイルを開いたら、最初のファイルを前に戻す。
  const first = opened[0];
  if (first && opened.length > 1) await openInLeftColumn(taskRoot, first);
  // 課題文 (進め方つき) の配置は課題文パネルが決める。
  await vscode.commands.executeCommand("stella.showTaskReadme", taskRoot).then(
    () => {
      void startTaskPreparation(taskRoot);
      if (loaded.ok)
        void suggestOxlintExtension(loaded.manifest, store.state, store).catch(() => undefined);
    },
    () => undefined,
  );
  if (first && isCompactTaskLayout()) await openInLeftColumn(taskRoot, first);
}

/**
 * 課題文を開く。このウィンドウが学習フォルダーだけを開いていれば、そのまま開く。
 * それ以外は学習フォルダーを開く (読み込み直したウィンドウか、切り替わった先の学習フォルダーの
 * ウィンドウで resumePendingTaskOpen が課題文を開く)。
 */
async function openTaskInWindow(
  store: TaskOpenStore,
  trainingRoot: string,
  taskRoot: string,
  problem?: string,
): Promise<void> {
  const folders = workspaceFolders();
  if (await windowIsTrainingRoot(folders, trainingRoot)) {
    await showTaskWorkspace(store, taskRoot, trainingRoot, problem);
    return;
  }
  let forceNewWindow = false;
  if (folders.length > 0 || vscode.workspace.workspaceFile) {
    const here = "このウィンドウで開く";
    const other = "新しいウィンドウで開く";
    const choice = await vscode.window.showInformationMessage(
      "課題を準備しました。学習フォルダーを開いて課題文を表示します",
      {
        modal: true,
        detail: `学習フォルダー: ${trainingRoot}\n課題フォルダー: ${taskRoot}\n\nこのウィンドウで開くと、いま開いているフォルダーは閉じます。`,
      },
      here,
      other,
    );
    if (!choice) return;
    forceNewWindow = choice === other;
  }
  // 控えは openFolder より前に書き終える。切り替わった先のウィンドウがすぐ読めるように。
  await savePendingTaskOpen(store.storageDir, {
    trainingRoot,
    taskRoot,
    ...(problem === undefined ? {} : { problem }),
  });
  await vscode.commands.executeCommand(
    "vscode.openFolder",
    vscode.Uri.file(trainingRoot),
    forceNewWindow ? { forceNewWindow: true } : { forceReuseWindow: true },
  );
}

/**
 * このウィンドウが控えた課題の学習フォルダーだけを開いていれば、受け取って課題文を開く。
 * 拡張の起動時 (読み込み直したウィンドウ) と、ウィンドウが前面に来たとき (すでに学習
 * フォルダーを開いていたウィンドウへ切り替わったとき) に呼ぶ。別のウィンドウ向けの控えは残す。
 */
export async function resumePendingTaskOpen(context: TaskOpenContext): Promise<void> {
  const folders = workspaceFolders();
  if (folders.length !== 1) return;
  const store = storeOf(context);
  const pending = await takePendingTaskOpen(store.storageDir, (p) =>
    windowIsTrainingRoot(folders, p.trainingRoot),
  );
  if (pending)
    await showTaskWorkspace(store, pending.taskRoot, pending.trainingRoot, pending.problem);
}

const CONFLICT_GUIDANCE: Record<TaskInstallConflict["reason"], string> = {
  occupied:
    "準備先のファイルを別の場所へ移すか、フォルダーの名前を変えてから、もう一度「VS Code で開く」を押してください。",
  updated:
    "自動更新を止めました。今の課題フォルダーを開いて作業を続けられます。新しいバージョンで始めるには、課題フォルダーの名前を変えてからもう一度「VS Code で開く」を押し、必要なファイルを新しいフォルダーに写してください。問題つきの課題を提出するには、新しいバージョンが必要です。",
  unsaved: "ファイルを保存してから、もう一度「VS Code で開く」を押してください。",
  damaged:
    "足りないファイルは自動では戻しません。課題フォルダーの名前を変えてから開き直すと、新しく準備します。自分のファイルは名前を変えたフォルダーに残ります。",
};

/** 上書きせずに止めた準備の、準備先と衝突したファイルを示す (04 §6)。 */
async function showConflict(
  store: TaskOpenStore,
  trainingRoot: string,
  conflict: TaskInstallConflict,
  problem?: string,
): Promise<void> {
  const log = preparationLog();
  log.appendLine(`[${new Date().toLocaleString()}] 課題を準備できませんでした (上書きしません)`);
  log.appendLine(`理由: ${conflict.summary}`);
  log.appendLine(`準備先: ${conflict.target}`);
  log.appendLine(`衝突したファイル (${conflict.files.length} 件):`);
  for (const file of conflict.files) log.appendLine(`  - ${file}`);
  log.appendLine(CONFLICT_GUIDANCE[conflict.reason]);
  log.appendLine("");
  const shown = conflict.files.slice(0, 10).map((file) => `・${file}`);
  if (conflict.files.length > shown.length)
    shown.push(`ほか ${conflict.files.length - shown.length} 件 (一覧は出力パネル)`);
  const openExisting = "今のフォルダーを開く";
  const showList = "一覧を表示";
  const reveal = "準備先を表示";
  const actions =
    conflict.reason === "occupied" || conflict.reason === "unsaved"
      ? [showList, reveal]
      : [openExisting, showList, reveal];
  const choice = await vscode.window.showWarningMessage(
    `${conflict.summary}。受講者のファイルは上書きしません`,
    {
      modal: true,
      detail: [
        `準備先: ${conflict.target}`,
        ...(shown.length > 0 ? ["衝突したファイル:", ...shown] : []),
        "",
        CONFLICT_GUIDANCE[conflict.reason],
      ].join("\n"),
    },
    ...actions,
  );
  if (choice === openExisting)
    await openTaskInWindow(store, trainingRoot, conflict.target, problem);
  else if (choice === showList) log.show(true);
  else if (choice === reveal)
    await vscode.commands.executeCommand("revealFileInOS", vscode.Uri.file(conflict.target));
}

async function prepareAndOpen(
  store: TaskOpenStore,
  raw: TaskBundle,
  variant: TaskVariant,
  problem?: string,
): Promise<void> {
  // 初めてなら尋ねずにホームの web-training を使い、課題文の表示まで止めない。
  const trainingRoot = await resolveTrainingRoot(store.state, { auto: true });
  if (!trainingRoot) return;
  const bundle = parsePublicTaskBundle(raw);
  if (bundle.manifest.id.split("/").length !== 3) throw new Error("配布する課題の定義が不正です");
  let taskRoot: string;
  let releasePreparation: (() => void) | undefined;
  try {
    taskRoot = await installTask(trainingRoot, bundle, {
      variant,
      loadRevisionFiles: async (taskId, contentHash) => {
        return await apiRequest<{ files: unknown; codeHashes?: unknown }>(
          taskRevisionFilesUrl(taskId, contentHash),
          {
            signal: AbortSignal.timeout(4_000),
          },
        );
      },
      beforeUpdate: async (root) => {
        await requireSavedTaskDocuments(root);
        // 古い依存の準備に新しい lockfile の指紋を付けないよう、置き換える前に止める。
        releasePreparation ??= holdTaskPreparation(root);
        await stopTaskPreparation(root);
      },
      beforeReplace: requireSavedTaskFile,
      onUpdated: (backupDir) => {
        const backup = backupDir ? ` 編集した配布ファイルの写しは ${backupDir} にあります。` : "";
        void vscode.window.showInformationMessage(
          `課題を新しいバージョンにしました。あなたのコードはそのまま残しています。${backup}`,
        );
      },
    }).finally(() => releasePreparation?.());
  } catch (error) {
    if (error instanceof TaskInstallConflict) {
      await showConflict(store, trainingRoot, error, problem);
      return;
    }
    throw error;
  }
  await openTaskInWindow(store, trainingRoot, taskRoot, problem);
}

/** Web の「VS Code で開く」から来た課題を準備して開く。 */
export async function openDistributedTask(
  context: TaskOpenContext,
  taskId: string,
  problem?: string,
): Promise<void> {
  const { bundle } = await apiRequest<TaskBundleResponse>(taskBundleUrl(taskId));
  if (bundle.manifest.id !== taskId) throw new Error("配布する課題の ID が一致しません");
  await prepareAndOpen(storeOf(context), bundle, "standard", problem);
}

/** 開いているファイルの課題フォルダーから、LMS の課題 ID を引く (ワークスペースの中だけ)。 */
async function activeTaskId(): Promise<string | undefined> {
  const active = vscode.window.activeTextEditor?.document.uri;
  if (active?.scheme !== "file") return undefined;
  const owner = workspaceFolders().find((folder) => isInside(folder, active.fsPath));
  if (!owner) return undefined;
  const root = await findTaskRoot(active.fsPath, [owner]);
  if (!root) return undefined;
  const receipt = await readDistribution(root).catch(() => undefined);
  if (receipt) return receipt.taskId;
  const loaded = await loadTask(root);
  return loaded.ok ? loaded.manifest.id : undefined;
}

/**
 * 前の課題の実装が壊れていて、この課題を始められないときに、固定した開始点を配る。
 * 今の課題フォルダーは変えず、隣の `<課題>-fixed-start/` に準備する。使ったことは
 * LMS と `.stella/support.json` に記録され、提出は「支援付き」になる。
 */
async function startFromFixedStart(store: TaskOpenStore): Promise<void> {
  const taskId = await activeTaskId();
  if (!taskId) {
    void vscode.window.showInformationMessage(
      "固定した開始点を使う課題のファイル (課題文など) を開いてから実行してください",
    );
    return;
  }
  const { fixedStart } = await apiRequest<TaskBundleResponse>(taskBundleUrl(taskId));
  if (!fixedStart) {
    void vscode.window.showInformationMessage(
      "この課題には固定した開始点がありません。進められないときは「STELLA: 管理者に相談する」を使ってください",
    );
    return;
  }
  const use = "固定した開始点を使う";
  const choice = await vscode.window.showWarningMessage(
    "固定した開始点から始めますか",
    {
      modal: true,
      detail: [
        "前の課題の実装が壊れていて、この課題を始められないときに使います。",
        "・前の課題まで動く状態のファイルを、別のフォルダー (<課題>-fixed-start) に準備します。今の課題フォルダーは変えません。",
        "・使ったことは記録され、この課題の提出は「支援付き」になります。罰ではなく、学習の記録です。",
      ].join("\n"),
    },
    use,
  );
  if (choice !== use) return;
  const { bundle } = await apiRequest<{ bundle: TaskBundle }>(taskFixedStartUrl(), {
    method: "POST",
    body: { taskId },
  });
  if (bundle.manifest.id !== taskId) throw new Error("配布する課題の ID が一致しません");
  await prepareAndOpen(store, bundle, "fixed-start");
}

async function reportErrors(work: () => Promise<void>): Promise<void> {
  try {
    await work();
  } catch (error) {
    void vscode.window.showErrorMessage(error instanceof Error ? error.message : String(error));
  }
}

/** 受け取りはウィンドウの中で 1 つずつ行う (前面に来るたびに呼ばれても重ならない)。 */
let resuming: Promise<void> = Promise.resolve();
function scheduleResume(context: TaskOpenContext): void {
  resuming = resuming.then(() => reportErrors(() => resumePendingTaskOpen(context)));
}
/** 予約した受け取りが終わるまで待つ (テスト用)。 */
export function settledTaskOpening(): Promise<void> {
  return resuming;
}

export function registerTaskOpening(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    preparationLog(),
    vscode.commands.registerCommand("stella.chooseTrainingFolder", () =>
      reportErrors(async () => {
        const root = await resolveTrainingRoot(context.globalState, { ask: true });
        if (root)
          void vscode.window.showInformationMessage(
            `学習フォルダーを ${root} にしました。次に開く課題から、この中に準備します`,
          );
      }),
    ),
    vscode.commands.registerCommand("stella.startFromFixedStart", () =>
      reportErrors(() => startFromFixedStart(storeOf(context))),
    ),
    // 学習フォルダーをすでに開いていたウィンドウは読み込み直されず、前面に来るだけ。
    vscode.window.onDidChangeWindowState((windowState) => {
      if (windowState.focused) scheduleResume(context);
    }),
  );
  scheduleResume(context);
}
