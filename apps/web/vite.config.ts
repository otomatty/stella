import { defineConfig } from "vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { copyPdfjsAssets } from "./vite-plugins/copy-pdfjs-assets.js";
import { buildInfo } from "./vite-plugins/build-info.js";
import { packArticleSkills } from "./vite-plugins/pack-article-skills.js";
import { noPrivateContent } from "./vite-plugins/no-private-content.js";
import { securityHeaders } from "./vite-plugins/security-headers.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const { version } = JSON.parse(readFileSync(path.join(__dirname, "package.json"), "utf8"));

function readAppCommit(): string {
  const githubSha = process.env.GITHUB_SHA?.trim();
  if (githubSha) return githubSha.slice(0, 7);

  try {
    return execFileSync("git", ["rev-parse", "--short", "HEAD"], {
      cwd: __dirname,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    })
      .trim()
      .slice(0, 7);
  } catch {
    return "";
  }
}

const commit = readAppCommit();

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(version),
  },
  plugins: [
    noPrivateContent(),
    // autoCodeSplitting は無効: 下記 manualChunks / lazy 設計に干渉させない。
    tanstackRouter({ target: "react", autoCodeSplitting: false }),
    react(),
    tailwindcss(),
    copyPdfjsAssets(),
    packArticleSkills(__dirname),
    securityHeaders(),
    buildInfo(version, commit),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
  // Vite の worker.format は既定で "iife"。 メイン bundle 側の manualChunks が
  // worker 側にも漏れて IIFE では使えないコード分割エラーになる (#code-splitting worker IIFE)。
  // worker は ES モジュール (chunk 分割可) として出力する。
  worker: {
    format: "es",
    plugins: () => [noPrivateContent()],
  },
  build: {
    rollupOptions: {
      output: {
        // 明示的な vendor チャンクは定義しない。 vendor チャンクを定義すると Vite の
        // preload ヘルパ等の共有モジュールがそこへ吸い込まれ、 entry が
        // そのチャンクを静的 import してしまう (lazy 化が無効になる) ため。
        // pdf は lazy コンポーネント (SlidesViewer) からのみ参照されるので、
        // Rollup の自動分割でオンデマンドな共有チャンクになる。
        manualChunks(id: string) {
          // Vite の preload ヘルパが vendor チャンクへ混入して eager 化するのを防ぐ。
          if (id.includes("vite/preload-helper")) return "preload-helper";
          return undefined;
        },
      },
    },
  },
});
