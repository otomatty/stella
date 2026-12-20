import type { TaskManifest } from "./manifest.js";
import type { RunnerId } from "./runners.js";

export const EXTENSION_VERSION_PARAM = "extension";

/** 新しい runner や manifest の項目を足したら、対応する拡張の最低版をここに足す。 */
const EXTENSION_REQUIREMENTS: {
  fields: Partial<Record<keyof TaskManifest, string>>;
  problemRunners: Partial<Record<RunnerId, string>>;
} = {
  problemRunners: {
    "node-test": "0.17.0",
    "dom-test": "0.17.0",
    "static-preview": "0.17.0",
  },
  fields: {
    toolchain: "0.14.0",
  },
};

/** 飛び級テストの受験者 (受講登録なし) に配布を返すときの最低版。指定の問題だけに案内できる拡張。 */
export const PLACEMENT_EXTENSION_VERSION = "0.21.0";

/** 課題の runner・問題の形式・設定に対応する拡張の最低版。 */
export function requiredExtensionVersion(manifest: TaskManifest): string {
  let required = "0.12.0";
  const versions = [
    EXTENSION_REQUIREMENTS.problemRunners[manifest.runner],
    ...Object.entries(EXTENSION_REQUIREMENTS.fields)
      .filter(([field]) => manifest[field as keyof TaskManifest] !== undefined)
      .map(([, version]) => version),
  ];
  if (manifest.problems.some((problem) => problem.folder)) versions.push("0.18.0");
  if (manifest.problems.some((problem) => problem.figures)) versions.push("0.23.0");
  if (
    manifest.runner === "e2e" ||
    manifest.runner === "next-app" ||
    manifest.problems.some(
      (problem) => problem.check || problem.statement !== undefined || problem.style !== undefined,
    )
  )
    versions.push("0.19.0");
  for (const version of versions) {
    if (version && extensionSatisfies(version, required)) required = version;
  }
  return required;
}

function parseVersion(version: string | undefined): bigint[] | null {
  if (
    version === undefined ||
    version.trim() !== version ||
    !/^[0-9]+\.[0-9]+\.[0-9]+$/.test(version)
  ) {
    return null;
  }
  return version.split(".").map((part) => BigInt(part));
}

/** 申告しない旧拡張と不正な版は、要件のある課題を開けない。 */
export function extensionSatisfies(declared: string | undefined, required: string): boolean {
  const actual = parseVersion(declared);
  const minimum = parseVersion(required);
  if (actual === null || minimum === null) return false;
  for (let index = 0; index < actual.length; index++) {
    if (actual[index] !== minimum[index]) return actual[index] > minimum[index];
  }
  return true;
}

export function extensionUpgradeMessage(required: string): string {
  return `この課題を開くには、VS Code の STELLA 拡張をバージョン ${required} 以上に更新してください。VS Code の拡張機能ビュー (Ctrl+Shift+X、Mac は Cmd+Shift+X) で「STELLA」を開いて更新し、もう一度 Web の「VS Code で開く」から開いてください。`;
}
