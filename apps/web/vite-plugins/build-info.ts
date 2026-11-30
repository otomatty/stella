import type { Plugin, Rolldown } from "vite";

/** HTML が読み込む入口チャンクのパス。worker は別のビルドなので含まれない。 */
export function entryFromBundle(bundle: Rolldown.OutputBundle, base: string): string {
  const entry = Object.values(bundle).find((item) => item.type === "chunk" && item.isEntry);
  if (!entry) {
    throw new Error("[build-info] 入口チャンクが成果物に無いため version.json を書き出せません");
  }
  return `${base}${entry.fileName}`;
}

export function buildInfo(version: string, commit: string): Plugin {
  let base = "/";
  return {
    name: "build-info",
    apply: "build",
    configResolved(config) {
      base = config.base;
    },
    generateBundle(_output, bundle) {
      this.emitFile({
        type: "asset",
        fileName: "version.json",
        source: JSON.stringify({ version, commit, entry: entryFromBundle(bundle, base) }),
      });
    },
  };
}
