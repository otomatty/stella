/**
 * 教材の画像 (図解 SVG・OS ごとの画面などのラスター画像 / ステージサムネイル) を R2 へ流す。
 *
 *   bun run --filter=@stella/content upload                  # local (--local)
 *   bun run --filter=@stella/content upload:remote           # remote (--remote)
 *   bun run --filter=@stella/content upload:thumbnails:remote # remote / サムネイルのみ
 *
 * スライドと手順の本文 は D1 の lessons.markdown に入るので、R2 に置くのは
 * 本文から参照される画像だけ。キーは manifest の assetPath() と一致していなければならない。
 *
 * サムネイルのキーは manifest の collectStageThumbnails() が計算する内容ハッシュ入りの
 * パスで、同じコミットの seed が D1 `stages.thumbnail_path` に書く値と必ず一致する。
 * デプロイ (`.github/workflows/deploy.yml`) は図解・サムネイルの両方をこのスクリプトで流す。
 *
 * put は冪等なので毎回全件流す。remote は Cloudflare API を直接叩くので (lib/r2.ts)、
 * 126 件でも同時 8 本で十数秒。差分台帳を持たないのは意図的 — キーが内容ハッシュでない
 * 図解 SVG では台帳が唯一の真実になり、`r2:orphans` で消したオブジェクトを
 * 「put 済み」として飛ばしてしまう。全件 put が安いうちは、実体を毎回置き直す方が強い。
 */

import { existsSync, readdirSync, statSync } from "node:fs";
import { basename, dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { assetPath, collectStageIcons, collectStageThumbnails } from "../src/manifest.js";
import { PROBLEM_DIAGRAM_ASSET_FOLDER, readTaskDiagrams } from "../src/problem-diagrams.js";
import { sortNatural } from "../src/natural-order.mjs";
import { createR2Client, putAll } from "./lib/r2.js";

const BUCKET = "stella-materials-public";
const remote = process.argv.includes("--remote");
/** 対象の絞り込み。既定は両方。 */
const onlyThumbnails = process.argv.includes("--thumbnails");
const onlyDiagrams = process.argv.includes("--diagrams");
const wantDiagrams = !onlyThumbnails || onlyDiagrams;
const wantThumbnails = !onlyDiagrams || onlyThumbnails;
const here = dirname(fileURLToPath(import.meta.url));
const contentRoot = join(here, "..");
const stagesRoot = join(contentRoot, "stages");

function dirsIn(path: string): string[] {
  // 並びは manifest.ts と揃える (自然順)。ここは R2 キーの列挙なので順序に意味は
  // 無いが、走査の対象が同じである以上、片方だけ辞書順にしておく理由も無い。
  return sortNatural(readdirSync(path).filter((e) => statSync(join(path, e)).isDirectory()));
}

/**
 * アップロード対象を先に全部数え上げる。
 *
 * assetPath() のキーは「ステージ slug + トピックディレクトリ名 + ファイル名」。
 * 同一ステージ内でトピック DIR 名が被ると上書きされるので、put の前に検出して止める。
 */
interface Target {
  source: string;
  contentType: string;
}

/**
 * トピックの assets/ から上げる画像。OS ごとの手順の画面 (`name.windows.png` /
 * `name.macos.png`。07 §11) はラスター画像になる。図解の元 (.html) と、ビルドが作る
 * `.diagram.png` (pptx 用・gitignore 済み) は上げない。
 */
const ASSET_CONTENT_TYPES: Record<string, string> = {
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
};

const targets = new Map<string, Target>();
const problemTargets = new Map<string, Target>();
const collisions: string[] = [];

for (const slug of wantDiagrams ? dirsIn(stagesRoot) : []) {
  const root = join(stagesRoot, slug, "modules");
  if (!existsSync(root)) continue;
  for (const moduleDir of dirsIn(root)) {
    const tasks = join(root, moduleDir, "tasks");
    for (const task of existsSync(tasks) ? dirsIn(tasks) : []) {
      for (const { file } of readTaskDiagrams(join(tasks, task), contentRoot).values()) {
        const key = assetPath(slug, PROBLEM_DIAGRAM_ASSET_FOLDER, basename(file));
        problemTargets.set(key, { source: file, contentType: "image/webp" });
      }
    }
    for (const lessonDir of dirsIn(join(root, moduleDir))) {
      if (lessonDir === "tasks" || lessonDir === "private") continue;
      const lessonPath = join(root, moduleDir, lessonDir);
      for (const topicDir of dirsIn(lessonPath)) {
        const assetsDir = join(lessonPath, topicDir, "assets");
        if (!existsSync(assetsDir)) continue;
        for (const file of readdirSync(assetsDir).sort()) {
          const contentType = ASSET_CONTENT_TYPES[extname(file).toLowerCase()];
          if (!contentType || file.endsWith(".diagram.png")) continue;
          const key = assetPath(slug, topicDir, file);
          const source = join(assetsDir, file);
          const seen = targets.get(key);
          if (seen) {
            collisions.push(`  ${key}\n    ${seen.source}\n    ${source}`);
            continue;
          }
          targets.set(key, { source, contentType });
        }
      }
    }
  }
}

for (const [key, target] of problemTargets) {
  const seen = targets.get(key);
  if (seen) collisions.push(`  ${key}\n    ${seen.source}\n    ${target.source}`);
  else targets.set(key, target);
}

// スキルツリーのアイコン (stages/<slug>/icon.svg) はステージ単位の画像なのでサムネイルと同じ括り。
const thumbnails = wantThumbnails
  ? [...collectStageThumbnails(stagesRoot), ...collectStageIcons(stagesRoot)]
  : [];
for (const thumb of thumbnails) {
  targets.set(thumb.key, { source: thumb.sourceFile, contentType: thumb.contentType });
}

if (collisions.length > 0) {
  console.error(
    `R2 のオブジェクトキーが ${collisions.length} 件衝突しています。` +
      "同一ステージ内でトピックディレクトリ名とファイル名が同じだと同じキーになります。\n" +
      "どちらかのファイル名を変えてください。\n" +
      collisions.join("\n"),
  );
  process.exit(1);
}

if (targets.size === 0) {
  // サムネイル単独の実行では「1 件も無い」は正常。まだ画像を置いていない状態でも
  // デプロイを落とさないよう、警告だけ出して抜ける。
  if (onlyThumbnails) {
    console.log("サムネイル (stages/<slug>/thumbnail.*) は 1 件もありません。何もしません。");
    process.exit(0);
  }
  console.error(
    "アップロード対象が 1 件も見つかりませんでした。stages/<slug>/modules の配置を確認してください。",
  );
  process.exit(1);
}

const concurrencyArg = process.argv.find((a) => a.startsWith("--concurrency="));
const concurrency = Math.max(1, Number(concurrencyArg?.split("=")[1] ?? 8) || 8);

console.log(
  `${targets.size} 件を R2 (${remote ? "remote" : "local"}) へアップロードします ` +
    `(図解 ${targets.size - thumbnails.length} / サムネイル ${thumbnails.length}、同時 ${concurrency})`,
);
const client = createR2Client(BUCKET, remote);
await putAll(
  client,
  [...targets].map(([key, target]) => ({
    key,
    file: target.source,
    contentType: target.contentType,
  })),
  concurrency,
);

console.log(
  `✓ ${targets.size} 件をアップロードしました (図解 ${targets.size - thumbnails.length} / サムネイル ${thumbnails.length})`,
);
