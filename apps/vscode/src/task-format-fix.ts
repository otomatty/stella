/**
 * 確認と同じ道具で、開いているファイルを整形して直す。
 * コマンドの引数の検証は task-commands.ts が受け持つ。
 */

import path from "node:path";
import * as vscode from "vscode";
import { formatTaskText, loadTask } from "./runner/run-task.js";
import type { SharedToolsPaths } from "./runner/shared-tools.js";
import { waitForTaskPreparation } from "./task-prepare.js";
import { setTaskBusy, taskBusy } from "./task-run-events.js";

const FORMAT_SOURCE = "STELLA (整形)";
const FORMAT_ACTION = "STELLA: 確認と同じ道具で整形して直す";
const FORMAT_COMMAND = "stella.formatWithChecker";

export async function fixTaskFormatting(input: {
  root: string;
  file: string;
  sharedTools: SharedToolsPaths;
}): Promise<void> {
  if (taskBusy() !== undefined) {
    void vscode.window.showInformationMessage("確認が終わってから押してください");
    return;
  }
  setTaskBusy("format");
  try {
    await formatAndSave(input);
  } finally {
    setTaskBusy(undefined);
  }
}

async function formatAndSave({
  root,
  file,
  sharedTools,
}: {
  root: string;
  file: string;
  sharedTools: SharedToolsPaths;
}): Promise<void> {
  // 確認と同じく、開いた課題の依存の準備が終わってから整形する。
  const controller = new AbortController();
  const waiting = waitForTaskPreparation(root, controller.signal);
  if (waiting) {
    await vscode.window.withProgress(
      {
        location: vscode.ProgressLocation.Notification,
        title: "整形の準備をしています",
        cancellable: true,
      },
      async (progress, token) => {
        token.onCancellationRequested(() => controller.abort());
        progress.report({ message: "依存パッケージを準備しています" });
        await waiting;
      },
    );
    if (controller.signal.aborted) {
      void vscode.window.showInformationMessage("整形を取り消しました");
      return;
    }
  }
  const loaded = await loadTask(root);
  if (!loaded.ok) {
    void vscode.window.showErrorMessage(loaded.errors.join("\n"));
    return;
  }
  const uri = vscode.Uri.file(path.join(root, ...file.split("/")));
  let document: vscode.TextDocument;
  try {
    document = await vscode.workspace.openTextDocument(uri);
  } catch (error) {
    void vscode.window.showErrorMessage(
      error instanceof Error ? error.message : "ファイルを開けませんでした",
    );
    return;
  }
  const original = document.getText();
  const formatted = await formatTaskText({
    root,
    manifest: loaded.manifest,
    sharedTools,
    file,
    text: original,
  });
  if (!formatted.ok) {
    void vscode.window.showErrorMessage(formatted.summary);
    return;
  }
  if (document.getText() !== original) {
    void vscode.window.showErrorMessage("整形中にファイルが変わりました。もう一度押してください");
    return;
  }
  if (formatted.text === original) {
    void vscode.window.showInformationMessage(
      "整形済みです。「確認して提出」をもう一度押してください",
    );
    return;
  }
  const edit = new vscode.WorkspaceEdit();
  edit.replace(document.uri, new vscode.Range(0, 0, document.lineCount, 0), formatted.text);
  const applied = await vscode.workspace.applyEdit(edit);
  if (!applied) {
    void vscode.window.showErrorMessage("整形した結果を書き込めませんでした");
    return;
  }
  const saveFailed = "保存できませんでした。保存してから「確認して提出」を押してください";
  await vscode.window.showTextDocument(document);
  if (vscode.window.activeTextEditor?.document !== document) {
    void vscode.window.showErrorMessage(saveFailed);
    return;
  }
  await vscode.commands.executeCommand("workbench.action.files.saveWithoutFormatting");
  if (document.isDirty) {
    void vscode.window.showErrorMessage(saveFailed);
    return;
  }
  void vscode.window.showInformationMessage(
    "確認と同じ道具で整形しました。「もう一度 確認して提出」を押してください",
  );
}

export function registerTaskFormatFix(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.languages.registerCodeActionsProvider(
      { scheme: "file" },
      {
        provideCodeActions(document, _range, codeActionContext) {
          const diagnostics = codeActionContext.diagnostics.filter(
            (diagnostic) => diagnostic.source === FORMAT_SOURCE,
          );
          if (diagnostics.length === 0) return [];
          const action = new vscode.CodeAction(FORMAT_ACTION, vscode.CodeActionKind.QuickFix);
          action.isPreferred = true;
          action.diagnostics = diagnostics;
          action.command = {
            title: FORMAT_ACTION,
            command: FORMAT_COMMAND,
            arguments: [document.uri],
          };
          return [action];
        },
      },
      { providedCodeActionKinds: [vscode.CodeActionKind.QuickFix] },
    ),
  );
}
