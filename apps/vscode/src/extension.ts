import { DISPLAY_NAME } from "@stella/shared/brand/display";
import { exchangeVscodeLink } from "@stella/shared/vscode/auth-exchange";
import * as vscode from "vscode";
import { AuthExpiredError, initApi } from "./api.js";
import { AuthStore, disposeAuthEvents } from "./auth.js";
import { setUrlDefaultsForMode, stellaUrl } from "./config.js";
import { isExtensionUriPath, parseLinkCode } from "./deep-link.js";
import { registerTaskCodeLens } from "./task-code-lens.js";
import { registerTaskCommands } from "./task-commands.js";
import { registerTaskDiagnostics } from "./task-diagnostics.js";
import { cancelTaskPreparations } from "./task-prepare.js";
import { registerTaskStatus } from "./task-status.js";
import { registerTaskTests } from "./task-tests.js";
import { setTaskBundleExtensionVersion } from "./task-bundle-url.js";
import { openDistributedTask, registerTaskOpening } from "./open-task.js";
import { refreshLearningSidebar, registerLearningSidebar } from "./tree.js";

async function openWebForConnect(): Promise<void> {
  const web = stellaUrl("webUrl");
  void vscode.window.showInformationMessage(
    `${DISPLAY_NAME} に接続していません。Web の課題一覧か、コード課題がある教材で「VS Code で開く」を押してください`,
  );
  await vscode.env.openExternal(vscode.Uri.parse(`${web}/stages`));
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
 * 課題 URI に載ってきた接続コードを使う。 接続済みの利用者には毎回の再交換を見せない
 * ため、 未接続だった時だけ結果を通知する (使用済みコードでの失敗も同様に黙って捨てる)。
 */
async function linkFromTaskUri(code: string, auth: AuthStore): Promise<void> {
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

async function handleLinkUri(uri: vscode.Uri, auth: AuthStore): Promise<void> {
  const code = parseLinkCode(uri.query);
  if (!code) {
    void vscode.window.showInformationMessage("接続コードがありません");
    return;
  }
  const failure = await exchangeLinkCode(code, auth);
  if (failure) {
    void vscode.window.showErrorMessage(failure.message);
    return;
  }
  void vscode.window.showInformationMessage(`${DISPLAY_NAME} に接続しました`);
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
      if (code) await linkFromTaskUri(code, auth);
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
    await handleLinkUri(uri, auth);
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
  registerLearningSidebar(context, auth);
  registerTaskCommands(context);
  registerTaskCodeLens(context);
  registerTaskDiagnostics(context);
  registerTaskTests(context);
  // 課題のレビュー結果を表示するパネル。
  // 開いている課題の「課題を確認する」「課題文」をステータスバーとエディターの右上に出す。
  registerTaskStatus(context);
  // 学習フォルダーを開いて読み込み直したウィンドウでは、ここで控えた課題文を開く。
  registerTaskOpening(context);

  context.subscriptions.push(
    { dispose: disposeAuthEvents },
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
  );
}

export function deactivate(): void {
  cancelTaskPreparations();
}
