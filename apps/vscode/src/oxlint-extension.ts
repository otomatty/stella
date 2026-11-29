import path from "node:path";
import type { TaskManifest } from "@stella/shared/tasks/manifest";
import * as vscode from "vscode";
import { childEnv, runProcess } from "./runner/process.js";
import { prepareSharedTsgolint } from "./runner/shared-tools.js";
import { findExecutable, resolveNpm } from "./runner/toolchain.js";

const OXLINT_EXTENSION_ID = "oxc.oxc-vscode";
const DISMISSED_KEY = "oxlintExtensionPromptDismissed";
const TYPE_AWARE_DISMISSED_KEY = "oxlintTypeAwarePromptDismissed";
const MANAGED_PATH_KEY = "oxlintManagedTsgolintPath";
const RESTART_COMMAND = "oxc.restartServer";

type StateStore = Pick<vscode.Memento, "get" | "update">;
type OpenedTask = Pick<TaskManifest, "toolchain" | "checks" | "runner">;
interface ToolLocation {
  storageDir: string;
  extensionPath: string;
}

let installPrompted = false;
let installedHere = false;
let typeAwarePrompted = false;
let suggesting = false;

async function suggestInstall(state: StateStore): Promise<boolean> {
  if (installPrompted || state.get<boolean>(DISMISSED_KEY)) return false;
  installPrompted = true;
  const install = "入れる";
  const dismiss = "今後表示しない";
  const choice = await vscode.window.showInformationMessage(
    "入力中に lint (oxlint) の指摘を表示するには、oxlint の VS Code 拡張が必要です。入れますか？",
    install,
    dismiss,
  );
  if (choice === dismiss) await state.update(DISMISSED_KEY, true);
  if (choice !== install || !vscode.workspace.isTrusted) return false;
  try {
    await vscode.commands.executeCommand(
      "workbench.extensions.installExtension",
      OXLINT_EXTENSION_ID,
    );
    installedHere = true;
    return true;
  } catch {
    const search = "拡張機能を検索";
    const action = await vscode.window.showWarningMessage(
      "oxlint の拡張を入れられませんでした。拡張機能ビューで検索できます。",
      search,
    );
    if (action === search) {
      await vscode.commands.executeCommand("workbench.extensions.search", OXLINT_EXTENSION_ID);
    }
    return false;
  }
}

async function prepareTsgolint({ storageDir, extensionPath }: ToolLocation): Promise<string> {
  const env = childEnv(process.env);
  const platform = process.platform;
  const node = await findExecutable("node", env, platform);
  const npm = await resolveNpm(node, env, platform);
  return prepareSharedTsgolint(
    {
      storageDir,
      tsgolintResourcesDir: path.join(extensionPath, "resources", "tools", "tsgolint"),
    },
    { env, platform, npm, exec: (spec) => runProcess({ ...spec, env: spec.env ?? env }) },
  );
}

function canConfigureOxc(): boolean {
  return vscode.workspace.isTrusted && !!vscode.extensions.getExtension(OXLINT_EXTENSION_ID);
}

async function configureTypeAware(state: StateStore, location: ToolLocation): Promise<void> {
  const config = vscode.workspace.getConfiguration("oxc");
  const currentPath = config.inspect<string>("path.tsgolint")?.globalValue;
  const managed = !!currentPath && currentPath === state.get<string>(MANAGED_PATH_KEY);
  if (currentPath !== undefined && !managed) return;

  const enabled = config.inspect<boolean>("typeAware")?.globalValue === true;
  let consent = false;
  if (
    !(managed && enabled) &&
    (!installPrompted || installedHere) &&
    !typeAwarePrompted &&
    !state.get<boolean>(TYPE_AWARE_DISMISSED_KEY)
  ) {
    typeAwarePrompted = true;
    const setup = "設定する";
    const dismiss = "今後表示しない";
    const choice = await vscode.window.showInformationMessage(
      "入力中にも型を使う lint の指摘を表示するため、Oxc 拡張のユーザー設定を変更します。型を使う lint を有効にし、STELLA が用意する tsgolint を使います。この設定は、ほかのフォルダーで Oxc 拡張を使うときにも効きます。",
      setup,
      dismiss,
    );
    if (choice === dismiss) await state.update(TYPE_AWARE_DISMISSED_KEY, true);
    consent = choice === setup;
  }
  // 同じパスを使い続けている間は、最初の同意に基づいて新しい版のパスに更新する。
  if ((!consent && !managed) || !canConfigureOxc()) return;

  let binary: string;
  try {
    binary = consent
      ? await vscode.window.withProgress(
          { location: vscode.ProgressLocation.Notification, title: "STELLA: tsgolint を準備中" },
          () => prepareTsgolint(location),
        )
      : await prepareTsgolint(location);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    void vscode.window.showWarningMessage(`tsgolint を準備できませんでした。 ${reason}`);
    return;
  }

  if (!canConfigureOxc()) return;
  const latest = vscode.workspace.getConfiguration("oxc");
  if (latest.inspect<string>("path.tsgolint")?.globalValue !== currentPath) return;
  const pathChanged = currentPath !== binary;
  const enable = consent && latest.inspect<boolean>("typeAware")?.globalValue !== true;
  if (pathChanged) {
    await latest.update("path.tsgolint", binary, vscode.ConfigurationTarget.Global);
    await state.update(MANAGED_PATH_KEY, binary);
  }
  if (enable) await latest.update("typeAware", true, vscode.ConfigurationTarget.Global);
  if ((pathChanged || enable) && (await vscode.commands.getCommands()).includes(RESTART_COMMAND))
    await vscode.commands.executeCommand(RESTART_COMMAND);
}

export async function suggestOxlintExtension(
  manifest: OpenedTask,
  state: StateStore,
  location: ToolLocation,
): Promise<void> {
  if (
    manifest.toolchain !== 2 ||
    !manifest.checks.lint ||
    !vscode.workspace.isTrusted ||
    suggesting
  )
    return;

  suggesting = true;
  try {
    if (!vscode.extensions.getExtension(OXLINT_EXTENSION_ID)) {
      if (!(await suggestInstall(state))) return;
      if (manifest.runner !== "ts-test" || !canConfigureOxc())
        void vscode.window.showInformationMessage("oxlint の拡張を入れました");
    }
    if (manifest.runner === "ts-test" && canConfigureOxc()) {
      await configureTypeAware(state, location);
    }
  } finally {
    suggesting = false;
  }
}
