import { readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { localMotionSource } from "../../src/local-motions.js";
import { quoteHash, type SceneEvidence } from "../../src/video-sources.js";
import type { VideoStoryboard } from "../../src/video-storyboard.js";

export function motionText(source: string): string[] {
  // 候補の抜き出しだけを行う。式から組み立てる文字は、併送する実装でAIが確かめる。
  const literal =
    /\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`/g;
  const clean = source
    .replace(literal, (token) => (token.startsWith("//") || token.startsWith("/*") ? " " : token))
    .replace(/\bimport\s+(?:[^;]*?\s+from\s+)?["'][^"']+["'];?/g, "");
  const text = new Set<string>();
  for (const match of clean.matchAll(literal)) {
    const value = match[0]
      .slice(1, -1)
      .replace(/\\n/g, "\n")
      .replace(/\\(["'`\\])/g, "$1")
      .trim();
    if (value) text.add(value);
  }
  for (const match of clean.matchAll(/>([^<>{]+)(?=[<{])/g)) {
    const value = match[1].trim();
    if (value) text.add(value);
  }
  return [...text];
}

/** sources の形・素材の実在を検査してから呼ぶ。動画のキャッシュ用の素材収集とは分ける。 */
export function videoSourceEvidence(
  root: string,
  topic: string,
  sb: VideoStoryboard,
  captureImages = new Map<string, string>(),
): Record<string, SceneEvidence> {
  const textFiles = new Map<string, string>();
  const binaryFiles = new Map<string, string>();
  return Object.fromEntries(
    sb.scenes.map((scene) => {
      if (!scene.sources?.length) return [scene.id, {}];
      const captureHashes: Record<string, string> = {};
      for (const source of scene.sources ?? []) {
        if (!("capture" in source) || !source.capture.startsWith("shot:")) continue;
        let encoded = captureImages.get(source.capture);
        if (encoded === undefined) {
          const data = readFileSync(join(root, "shots", `${source.capture.slice(5)}.png`));
          if (data.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a")
            throw new Error(`PNG ではありません: ${source.capture}`);
          encoded = data.toString("base64");
          captureImages.set(source.capture, encoded);
        }
        captureHashes[source.capture] = quoteHash(encoded);
      }
      const motionSources: Record<string, string> = {};
      // 組み込みは共通実装を参照するため、トピック境界を持つ収集器には渡さない。
      if (scene.kind === "motion" && scene.motion.startsWith("local:")) {
        const source = localMotionSource(root, topic, scene.motion.slice(6));
        for (const file of source.files) {
          const key = relative(root, file).replaceAll("\\", "/");
          if (/\.[cm]?[jt]sx?$/i.test(file)) {
            let text = textFiles.get(file);
            if (text === undefined) {
              text = readFileSync(file, "utf8");
              textFiles.set(file, text);
            }
            motionSources[key] = text;
          } else {
            let encoded = binaryFiles.get(file);
            if (encoded === undefined) {
              encoded = readFileSync(file).toString("base64");
              binaryFiles.set(file, encoded);
            }
            captureHashes[key] = quoteHash(encoded);
          }
        }
      }
      return [
        scene.id,
        {
          captureHashes,
          motionSources,
          motionText: Object.values(motionSources).flatMap(motionText),
        },
      ];
    }),
  );
}
