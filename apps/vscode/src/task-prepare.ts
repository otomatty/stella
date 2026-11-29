import { RUNNERS } from "@stella/shared/tasks/runners";
import * as vscode from "vscode";
import { loadTask, normalizeTaskRoot, prepareTaskDependencies } from "./runner/run-task.js";
import type { SharedToolsPaths } from "./runner/shared-tools.js";

const preparations = new Map<string, { controller: AbortController; promise: Promise<void> }>();
const preparationHolds = new Map<string, number>();
let ui:
  | {
      output: vscode.OutputChannel;
      status: vscode.StatusBarItem;
      sharedTools: SharedToolsPaths;
      active: number;
    }
  | undefined;

function inWorkspace(root: string): boolean {
  return Boolean(vscode.workspace.getWorkspaceFolder(vscode.Uri.file(root)));
}

export function cancelTaskPreparations(): void {
  for (const { controller } of preparations.values()) controller.abort();
}

export function stopTaskPreparation(taskRoot: string): Promise<void> | undefined {
  const root = normalizeTaskRoot(taskRoot, process.platform);
  const preparation = preparations.get(root);
  preparation?.controller.abort();
  return preparation?.promise;
}

export function registerTaskPreparation(
  context: vscode.ExtensionContext,
  output: vscode.OutputChannel,
  sharedTools: SharedToolsPaths,
): void {
  const status = vscode.window.createStatusBarItem(
    "stella.taskPreparation",
    vscode.StatusBarAlignment.Left,
  );
  status.name = "STELLA 依存パッケージの準備";
  status.text = "$(sync~spin) 依存パッケージを準備中…";
  ui = { output, status, sharedTools, active: 0 };
  context.subscriptions.push(
    vscode.workspace.onDidChangeWorkspaceFolders(() => {
      for (const [root, { controller }] of preparations) {
        if (!inWorkspace(root)) controller.abort();
      }
    }),
    {
      dispose: () => {
        cancelTaskPreparations();
        ui = undefined;
        status.dispose();
      },
    },
  );
}

export function startTaskPreparation(taskRoot: string): Promise<void> | undefined {
  const root = normalizeTaskRoot(taskRoot, process.platform);
  const existing = preparations.get(root);
  if (existing) return existing.promise;
  const display = ui;
  if (!display || preparationHolds.has(root) || !vscode.workspace.isTrusted || !inWorkspace(root))
    return;

  const controller = new AbortController();
  const { signal } = controller;
  const promise = loadTask(root)
    .then(async (loaded) => {
      if (!loaded.ok || signal.aborted || !vscode.workspace.isTrusted || !inWorkspace(root)) return;
      const runner = RUNNERS[loaded.manifest.runner];
      if (!runner.requiresNode && runner.plan !== "dotnet") return;

      display.active++;
      try {
        display.status.show();
        display.output.appendLine(
          `[${new Date().toLocaleString()}] 依存パッケージの準備: ${loaded.manifest.title}`,
        );
        await prepareTaskDependencies({
          root,
          manifest: loaded.manifest,
          sharedTools: display.sharedTools,
          signal,
          log: (line) => {
            if (!signal.aborted) display.output.append(line);
          },
        });
      } finally {
        display.active--;
        if (ui === display && display.active === 0) display.status.hide();
      }
    })
    .catch((error: unknown) => {
      if (!signal.aborted) {
        const message = error instanceof Error ? error.message : String(error);
        display.output.appendLine(`依存パッケージを準備できませんでした: ${message}`);
      }
    })
    .finally(() => {
      preparations.delete(root);
    });
  preparations.set(root, { controller, promise });
  return promise;
}

/** 確認や配布ファイルの更新中は、同じフォルダーで新たな準備を始めない。 */
export function holdTaskPreparation(taskRoot: string): () => void {
  const root = normalizeTaskRoot(taskRoot, process.platform);
  preparationHolds.set(root, (preparationHolds.get(root) ?? 0) + 1);
  return () => {
    const remaining = (preparationHolds.get(root) ?? 1) - 1;
    if (remaining === 0) preparationHolds.delete(root);
    else preparationHolds.set(root, remaining);
  };
}

/** 確認の中断では待つのをやめる。開いた課題の準備は続ける。 */
export function waitForTaskPreparation(
  taskRoot: string,
  signal: AbortSignal,
): Promise<void> | undefined {
  const root = normalizeTaskRoot(taskRoot, process.platform);
  const pending = preparations.get(root)?.promise;
  if (!pending) return;
  if (signal.aborted) return Promise.resolve();
  let onAbort: () => void;
  return Promise.race([
    pending,
    new Promise<void>((resolve) => {
      onAbort = resolve;
      signal.addEventListener("abort", onAbort, { once: true });
    }),
  ]).finally(() => signal.removeEventListener("abort", onAbort));
}
