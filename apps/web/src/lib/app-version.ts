// Web の package.json の版とビルドしたコミットを Vite の define で埋め込む。
export const APP_VERSION: string = typeof __APP_VERSION__ === "string" ? __APP_VERSION__ : "dev";
export const APP_COMMIT: string | null =
  typeof __APP_COMMIT__ === "string" && __APP_COMMIT__ ? __APP_COMMIT__ : null;

export function formatAppVersion(version: string, commit: string | null): string {
  return commit ? `v${version} (${commit})` : `v${version}`;
}
