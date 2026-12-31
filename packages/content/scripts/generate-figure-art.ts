import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { checkDiagramWebp } from "../src/problem-diagrams";
import { buildArtRequest, parseVideoArt } from "../src/video-art";
import { generateGeminiArt } from "./lib/gemini-art";

const root = fileURLToPath(new URL("../", import.meta.url));

async function main() {
  const args = process.argv.slice(2);
  let only: string[] | undefined;
  let force = false;
  let dryRun = false;
  let model = process.env.VIDEO_ART_MODEL?.trim() || "gemini-nano-banana-2.1";
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--") continue;
    if (arg === "--force") force = true;
    else if (arg === "--dry-run") dryRun = true;
    else if (arg === "--only" || arg === "--model") {
      const value = args[++i];
      if (!value || value.startsWith("--")) throw new Error(`${arg} に値を指定してください`);
      if (arg === "--only") only = [...new Set(value.split(","))];
      else model = value;
    } else throw new Error(`不明な引数: ${arg}`);
  }
  if (!/^[a-zA-Z0-9._-]+$/.test(model)) throw new Error("モデルの id が不正です");

  const out = join(root, "figure-art");
  const art = parseVideoArt(JSON.parse(await readFile(join(out, "art.json"), "utf8")));
  for (const name of only ?? []) {
    if (!(name in art)) throw new Error(`art「${name}」がありません`);
  }
  const style = await readFile(join(root, "narration/art-style.md"), "utf8");
  const names = (only ?? Object.keys(art))
    .sort()
    .filter((name) => only || force || !existsSync(join(out, `${name}.webp`)));
  for (const name of names) {
    const file = join(out, `${name}.webp`);
    const body = buildArtRequest(style, art[name]);
    if (dryRun) {
      console.log(
        `作成予定: ${file}\nモデル: ${model}\n縦横比: ${art[name].aspect}\n${style.trim()}\n\nScene: ${art[name].prompt}`,
      );
      continue;
    }
    const image = await generateGeminiArt(model, body);
    const work = await mkdtemp(join(out, ".pending-"));
    try {
      const input = join(work, "image");
      const pending = join(work, "art.webp");
      await writeFile(input, image);
      const result = spawnSync(
        "ffmpeg",
        [
          "-hide_banner",
          "-nostdin",
          "-loglevel",
          "error",
          "-i",
          input,
          "-vf",
          "scale=w='min(800,iw)':h='min(800,ih)':force_original_aspect_ratio=decrease",
          "-frames:v",
          "1",
          "-c:v",
          "libwebp",
          "-quality",
          "90",
          pending,
        ],
        { encoding: "utf8" },
      );
      if (result.error) throw result.error;
      if (result.status !== 0)
        throw new Error(`${file}: ffmpeg の変換に失敗しました\n${result.stderr}`);
      checkDiagramWebp(await readFile(pending), file, true);
      await rename(pending, file);
      console.log(`作成しました: ${file}`);
    } finally {
      await rm(work, { recursive: true, force: true });
    }
  }
  if (!names.length) console.log("作る絵はありません");
}

main().catch((error: Error) => {
  console.error(error.message);
  process.exitCode = 1;
});
