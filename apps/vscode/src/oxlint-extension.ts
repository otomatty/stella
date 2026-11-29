import type { TaskManifest } from "@stella/shared/tasks/manifest";
import * as vscode from "vscode";

// 正式な拡張 ID は実機の VS Code で確かめる予定。
const OXLINT_EXTENSION_ID = "oxc.oxc-vscode";
const DISMISSED_KEY = "oxlintExtensionPromptDismissed";
let prompted = false;

export async function suggestOxlintExtension(
  manifest: Pick<TaskManifest, "toolchain" | "checks">,
  state: Pick<vscode.Memento, "get" | "update">,
): Promise<void> {
  if (
    manifest.toolchain !== 2 ||
    !manifest.checks.lint ||
    prompted ||
    state.get<boolean>(DISMISSED_KEY) ||
    vscode.extensions.getExtension(OXLINT_EXTENSION_ID)
  ) {
    return;
  }
  prompted = true;
  const install = "入れる";
  const dismiss = "今後表示しない";
  const choice = await vscode.window.showInformationMessage(
    "入力中に lint (oxlint) の指摘を表示するには、oxlint の VS Code 拡張が必要です。入れますか？",
    install,
    dismiss,
  );
  if (choice === dismiss) {
    await state.update(DISMISSED_KEY, true);
  } else if (choice === install) {
    try {
      await vscode.commands.executeCommand(
        "workbench.extensions.installExtension",
        OXLINT_EXTENSION_ID,
      );
    } catch {
      const search = "拡張機能を検索";
      const action = await vscode.window.showWarningMessage(
        "oxlint の拡張を入れられませんでした。拡張機能ビューで検索できます。",
        search,
      );
      if (action === search) {
        await vscode.commands.executeCommand("workbench.extensions.search", OXLINT_EXTENSION_ID);
      }
      return;
    }
    await vscode.window.showInformationMessage("oxlint の拡張を入れました");
  }
}
