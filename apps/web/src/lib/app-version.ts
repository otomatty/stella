// Web の package.json の版は Vite の define、ビルドしたコミットは HTML の meta で渡す。
export const APP_VERSION: string = typeof __APP_VERSION__ === "string" ? __APP_VERSION__ : "dev";
export const APP_COMMIT: string | null = commitFromDocument(
  typeof document === "undefined" ? undefined : document,
);

export function commitFromDocument(
  doc: Pick<Document, "querySelector"> | undefined,
): string | null {
  return doc?.querySelector('meta[name="stella-commit"]')?.getAttribute("content")?.trim() || null;
}

export function formatAppVersion(version: string, commit: string | null): string {
  return commit ? `v${version} (${commit})` : `v${version}`;
}
