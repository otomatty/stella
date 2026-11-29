import {
  motionSceneProps,
  remotionGenerationCode,
  renderMotionFrames,
  renderMotionStill,
} from "./lib/remotion-render.js";
import { codeFontCss } from "./lib/scene-code-html.js";
import { createHash } from "node:crypto";
import { storyboardAssets, extractClipFrames } from "./lib/storyboard-assets.js";
/** 場面ごとの動画。CLI とデプロイの動画生成で共用する。 */
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { parseSlides } from "../src/parse-slides.js";
import { pathToFileURL } from "node:url";
import { chromium, type Browser } from "playwright";
import { estimateSpeechSeconds, speechOf } from "../src/narration.js";
import { splitNarration, trimSilence } from "../src/narration-split.js";
import {
  sceneCaptionsVtt,
  sceneSpeeches,
  sceneVideoSequence,
  type TextScene,
} from "../src/scene-timeline.js";
import { mixSceneSfx, sceneSfxCues, synthesizeSceneSfx } from "../src/scene-sfx.js";
import {
  parseStoryboard,
  sceneBoardName,
  storyboardStates,
  type Scene,
  type ViewSceneState,
} from "../src/video-storyboard.js";
import {
  AUDIO_RATE,
  decodePcm,
  decodeTrimmedPcm,
  encodeNarration,
  measureLoudness,
  probeDuration,
  toPosterJpeg,
  writeNarrationWav,
} from "./lib/ffmpeg.js";
import {
  collectNarrationTopics,
  contentRoot,
  loadGlobalReadings,
  type NarrationTopic,
  selectTopicsById,
  topicIdsFromArgs,
} from "./lib/narration-topics.js";
import { sceneCacheHash, sceneVideoSourceHash, touchVideoCacheFile } from "./lib/scene-cache.js";
import { sceneHtml, textSceneHtml, sceneFontCss, type ScenePageWindow } from "./lib/scene-html.js";
import { encodeScene, encodeSceneFrames, runFfmpeg } from "./lib/scene-encode.js";
import {
  createTtsProvider,
  isCachedTtsRequired,
  lessonVideoTtsCacheDir,
  QuotaExhaustedError,
  mapPool,
  synthesizeCached,
  type TtsProvider,
  type TtsProviderName,
  type VoiceConfig,
} from "./lib/tts.js";
import type { SceneVideoPreviewItem } from "./lib/video-preview-page.js";

export const SCENE_GENERATOR_VERSION = 3;
const GENERATOR_VERSION = SCENE_GENERATOR_VERSION;
/** 指定の出力先の直下だけを掃除し、リンクで別のフォルダーを消さない。 */
export function prepareSceneStills(outputRoot: string, stage: string, topic: string): string {
  if (![stage, topic].every((part) => /^[\w-]+$/.test(part)))
    throw new Error("静止画の出力先が想定の場所ではありません");
  mkdirSync(outputRoot, { recursive: true });
  let dir = realpathSync(outputRoot);
  for (const part of [stage, topic, "stills"]) {
    const expected = join(dir, part);
    mkdirSync(expected, { recursive: true });
    if (realpathSync(expected) !== expected)
      throw new Error("静止画の出力先が想定の場所ではありません");
    dir = expected;
  }
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if ((entry.isFile() || entry.isSymbolicLink()) && /\.png$/i.test(entry.name))
      unlinkSync(join(dir, entry.name));
  }
  return dir;
}
const REFRESH_AUDIO_SCOPE = "Gemini は動画全体、それ以外は指定した場面の音声を作り直します";

export function argumentsOf(args: string[]) {
  const selectors: string[] = [];
  const refreshAudio: string[] = [];
  const topicIds = topicIdsFromArgs(args);
  let stills = false,
    tts: TtsProviderName | undefined,
    ttsModel = process.env.VIDEO_TTS_MODEL?.trim() || undefined,
    out = join(contentRoot, "dist/video");
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--") continue;
    if (a === "--stills") stills = true;
    else if (a === "--refresh-audio") {
      const value = args[++i];
      if (!value || value.startsWith("--") || value.split(",").some((id) => !id.trim()))
        throw new Error(
          `--refresh-audio にカンマ区切りの場面のidを指定してください。${REFRESH_AUDIO_SCOPE}`,
        );
      const ids = value.split(",").map((id) => id.trim());
      refreshAudio.push(...ids);
    } else if (a === "--topics") {
      i += 1;
    } else if (a === "--tts") {
      const name = args[++i];
      if (!["gemini", "openjtalk", "fake"].includes(name))
        throw new Error("--tts は gemini・openjtalk・fake から選んでください");
      tts = name as TtsProviderName;
    } else if (a === "--tts-model") {
      const value = args[++i];
      if (!value?.trim() || value.startsWith("--"))
        throw new Error("--tts-model に音声モデルのIDを指定してください");
      ttsModel = value.trim();
    } else if (a === "--out") {
      if (!args[i + 1] || args[i + 1].startsWith("--"))
        throw new Error("--out にフォルダーを指定してください");
      out = resolve(args[++i]);
    } else if (a.startsWith("--")) throw new Error(`不明なオプション: ${a}`);
    else selectors.push(a);
  }
  if (stills && refreshAudio.length)
    throw new Error("--refresh-audio と --stills は同時に指定できません");
  return {
    selectors,
    stills,
    tts,
    ttsModel,
    out,
    topicIds,
    refreshAudio: [...new Set(refreshAudio)],
  };
}

function topicSpeech(speechesByScene: string[][]): string {
  return speechesByScene.flat().join("\n\n");
}

/** 生成と同じ読み上げを合成単位ごとに返す。タイトル画面を含む。 */
export function sceneTopicTtsSpeeches(
  topic: ReturnType<typeof collectNarrationTopics>[number],
  unit: "cue" | "topic",
): string[] {
  const json = JSON.parse(readFileSync(join(topic.topicDir, "video.json"), "utf8"));
  const assets = storyboardAssets(contentRoot, topic.topicDir, json, { onlyReferenced: true });
  const { storyboard, issues } = parseStoryboard(json, assets.context);
  if (!storyboard || issues.some((issue) => issue.message.includes("イラストがまだありません")))
    throw new Error(issues.map((issue) => `${issue.path}: ${issue.message}`).join(" / "));
  const estimates = storyboard.scenes.map((scene) =>
    scene.beats.map((beat) =>
      estimateSpeechSeconds(speechOf({ text: beat.say, speech: beat.speech }, topic.readings)),
    ),
  );
  const sequence = sceneVideoSequence(
    storyboard.scenes,
    estimates,
    { ...topic, summary: storyboard.summary },
    assets.context.clips,
    undefined,
    storyboard.schema,
    assets.images,
  );
  const speeches = sequence.map(({ scene }) => sceneSpeeches(scene, topic.readings));
  return unit === "topic" ? [topicSpeech(speeches)] : speeches.flat();
}

/** 壊れた復元音声は捨てて再合成する。合成そのもののエラーは呼び出し元へ返す。 */
async function cachedScenePcm(
  provider: TtsProvider,
  speech: string,
  cache: string,
  refresh: boolean,
  decode: (file: string) => Promise<Int16Array>,
): Promise<Int16Array> {
  const result = await synthesizeCached(provider, speech, cache, refresh);
  try {
    const pcm = await decode(result.file);
    if (!pcm.length) throw new Error("音声キャッシュが空です");
    touchVideoCacheFile(result.file);
    return pcm;
  } catch (error) {
    if (!result.cached) throw error;
    rmSync(result.file, { force: true });
    return cachedScenePcm(provider, speech, cache, !isCachedTtsRequired(), decode);
  }
}
async function cueSceneAudio(
  scene: Scene | TextScene,
  speeches: string[],
  provider: TtsProvider,
  cache: string,
  refresh: boolean,
): Promise<Int16Array[]> {
  const weights = speeches.map(estimateSpeechSeconds);
  return mapPool(speeches, provider.concurrency, async (speech, i) => {
    let pcm = await cachedScenePcm(provider, speech, cache, refresh, decodeTrimmedPcm);
    const abnormal = () => {
      const ratio = pcm.length / AUDIO_RATE / weights[i];
      return ratio < 0.4 || ratio > 2;
    };
    if (abnormal() && provider.nondeterministic)
      pcm = await cachedScenePcm(provider, speech, cache, true, decodeTrimmedPcm);
    if (abnormal()) throw new Error(`${scene.id}: 文${i + 1}の音声の長さが推定と合いません`);
    return pcm;
  });
}

/** 動画の読み上げを場面ごと・文ごとの PCM にする。 */
export async function topicAudio(
  scenes: readonly (Scene | TextScene)[],
  readings: Record<string, string>,
  provider: TtsProvider,
  cache: string,
  refreshIds: readonly string[] = [],
  topicLabel = "動画",
): Promise<Int16Array[][]> {
  const speeches = scenes.map((scene) => sceneSpeeches(scene, readings));
  if (provider.unit === "cue") {
    const pcms: Int16Array[][] = [];
    for (const [i, scene] of scenes.entries()) {
      pcms.push(
        await cueSceneAudio(scene, speeches[i], provider, cache, refreshIds.includes(scene.id)),
      );
    }
    return pcms;
  }

  const weights = speeches.map((group) => group.map(estimateSpeechSeconds));
  const refresh = scenes.some((scene) => refreshIds.includes(scene.id));

  async function audioFor(from: number, to: number, refresh: boolean) {
    const groupSpeeches = speeches.slice(from, to);
    const speech = topicSpeech(groupSpeeches);
    const segmentWeights = weights.slice(from, to).flat();
    const offset = speeches.slice(0, from).flat().length;

    async function attempt(refresh: boolean) {
      const pcm = await cachedScenePcm(provider, speech, cache, refresh, decodePcm);
      const split = splitNarration(pcm, AUDIO_RATE, segmentWeights);
      if (!split.ok) {
        const first = offset + 1;
        const last = offset + segmentWeights.length;
        const range = first === last ? `文${first}` : `文${first}〜${last}`;
        return { ok: false, reason: `${range}: ${split.reason}` } as const;
      }
      const pcms = split.segments.map(({ start, end }) =>
        trimSilence(pcm.subarray(start, end), AUDIO_RATE),
      );
      const problems = pcms.flatMap((p, i) => {
        const ratio = p.length / AUDIO_RATE / segmentWeights[i];
        return ratio < 0.4 || ratio > 2
          ? [`文${offset + i + 1}の音声の長さが推定と合いません`]
          : [];
      });
      if (problems.length) return { ok: false, reason: problems.join(" / ") } as const;
      let index = 0;
      const grouped = groupSpeeches.map((group) => {
        const scenePcms = pcms.slice(index, index + group.length);
        index += group.length;
        return scenePcms;
      });
      return { ok: true, pcms: grouped } as const;
    }

    const result = await attempt(refresh);
    return result.ok || isCachedTtsRequired() ? result : attempt(true);
  }

  const full = await audioFor(0, scenes.length, refresh);
  if (full.ok) return full.pcms;
  const failure = (reason: string) =>
    new Error(`${topicLabel}: 音声の分割・長さの検査に失敗しました: ${reason}`);
  if (scenes.length < 2) throw failure(full.reason);

  const seconds = weights.map((group) => group.reduce((sum, weight) => sum + weight, 0));
  const midpoint = seconds.reduce((sum, weight) => sum + weight, 0) / 2;
  let boundary = 1;
  let elapsed = 0;
  let bestDistance = Infinity;
  for (let i = 1; i < scenes.length; i++) {
    elapsed += seconds[i - 1];
    const distance = Math.abs(elapsed - midpoint);
    if (distance < bestDistance) {
      bestDistance = distance;
      boundary = i;
    }
  }
  console.warn(
    `${topicLabel}: ${full.reason}。音声を場面 ${scenes[boundary].id} の手前で 2 つに分けます`,
  );
  const first = await audioFor(0, boundary, refresh);
  if (!first.ok) throw failure(first.reason);
  const last = await audioFor(boundary, scenes.length, refresh);
  if (!last.ok) throw failure(last.reason);
  return [...first.pcms, ...last.pcms];
}

function sceneGenerationCode(hasMotion = false): Record<string, string> {
  const files = [
    "./build-scene-video.ts",
    "./lib/scene-cache.ts",
    "./lib/scene-html.ts",
    "./lib/scene-view-html.ts",
    "./lib/scene-code-html.ts",
    "../src/scene-code.ts",
    "../src/scene-overlays.ts",
    "../src/term-ruby.ts",
    "./lib/scene-encode.ts",
    "./lib/storyboard-assets.ts",
    "./lib/ffmpeg.ts",
    "../src/storyboard-assets.ts",
    "../src/scene-layout.ts",
    "../src/scene-timeline.ts",
    "../src/scene-sfx.ts",
    "../src/scene-view.ts",
    "../src/view-chrome.ts",
    "../src/video-storyboard.ts",
    "../src/video-art.ts",
    "../src/video-shots.ts",
    "../src/narration.ts",
    "../src/narration-split.ts",
    "../src/local-motions.ts",
    "../src/local-motion-id.ts",
    "./lib/motion-entry.ts",
  ];
  if (hasMotion) files.push("./lib/remotion-render.ts", "./lib/remotion-runtime.mjs");
  return {
    ...Object.fromEntries(
      files.map((file) => [file, readFileSync(new URL(file, import.meta.url), "utf8")]),
    ),
    ...(hasMotion ? remotionGenerationCode() : {}),
    // フォントの実体も含める。インストール先の絶対パスは含めない。
    font: (sceneFontCss + codeFontCss).replace(
      /url\(([^)]+)\)/g,
      (_match, url: string) =>
        `url(${createHash("sha256")
          .update(readFileSync(new URL(url)))
          .digest("hex")})`,
    ),
  };
}

/** 素材の検査と配信ハッシュは、ブラウザも音声合成も使わない。 */
export function planSceneTopic(
  topic: ReturnType<typeof collectNarrationTopics>[number],
  voice: string,
) {
  const json = JSON.parse(readFileSync(join(topic.topicDir, "video.json"), "utf8"));
  const assets = storyboardAssets(contentRoot, topic.topicDir, json, {
    onlyReferenced: true,
    freshVideoHashes: true,
  });
  const { storyboard, issues } = parseStoryboard(json, assets.context);
  if (!storyboard || issues.some((i) => i.message.includes("イラストがまだありません")))
    throw new Error(issues.map((i) => `${i.path}: ${i.message}`).join(" / "));
  return sceneVideoSourceHash({
    version: SCENE_GENERATOR_VERSION,
    storyboard,
    title: topic.title,
    header: topic.header,
    takeaway: topic.takeaway,
    readings: topic.readings,
    voice,
    assets: assets.hashes,
    code: sceneGenerationCode(storyboard.scenes.some((scene) => scene.kind === "motion")),
  });
}

export async function buildSceneTopic(
  browser: Browser,
  options: ReturnType<typeof argumentsOf>,
  topic: ReturnType<typeof collectNarrationTopics>[number],
  provider: TtsProvider | undefined,
  onlyReferenced = false,
) {
  const file = join(topic.topicDir, "video.json");
  const json = JSON.parse(readFileSync(file, "utf8"));
  const assets = storyboardAssets(contentRoot, topic.topicDir, json, { onlyReferenced });
  const { storyboard, issues } = parseStoryboard(json, assets.context);
  for (const issue of issues)
    console.info(`${issue.level}: ${topic.stageSlug}/${topic.id}:${issue.path}: ${issue.message}`);
  if (!storyboard) throw new Error("絵コンテの検査エラーがあります");
  if (issues.some((i) => i.message.includes("イラストがまだありません")))
    throw new Error("イラストがまだありません。video:art を実行してください");
  if (!/^[\w-]+$/.test(topic.id)) throw new Error("トピックIDは英数字とハイフンにしてください");
  const boards = storyboard.boards ?? {};
  const out = join(options.out, topic.stageSlug, topic.id),
    cache = join(contentRoot, "dist/video-cache/scenes");
  mkdirSync(out, { recursive: true });
  mkdirSync(cache, { recursive: true });
  const work = mkdtempSync(join(cache, "work-"));
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1,
  });
  try {
    await extractClipFrames(contentRoot, work, assets);
    const page = await context.newPage();
    await page.route(
      (url) => url.protocol !== "file:",
      (route) => route.abort(),
    );
    const motionTopic = storyboard.scenes.some(
      (scene) => scene.kind === "motion" && scene.motion.startsWith("local:"),
    )
      ? topic.topicDir
      : undefined;
    const states = storyboardStates(storyboard);
    // Layout を先に確認する。はみ出す図のために API を呼ばない。
    const estimates = storyboard.scenes.map((s) =>
      s.beats.map((b) =>
        estimateSpeechSeconds(speechOf({ text: b.say, speech: b.speech }, topic.readings)),
      ),
    );
    let sequence = sceneVideoSequence(
      storyboard.scenes,
      estimates,
      { ...topic, summary: storyboard.summary },
      assets.context.clips,
      undefined,
      storyboard.schema,
      assets.images,
    );
    const sceneBoard = (i: number) => {
      const name = sceneBoardName(storyboard.scenes[i]);
      return name === undefined ? { cols: 1, rows: 1, nodes: [] } : boards[name];
    };
    const sceneAssets = (i: number) => {
      const scene = storyboard.scenes[i];
      const refs = new Set(
        scene.kind === "view"
          ? [
              scene.image,
              ...scene.beats.flatMap((b) =>
                b.clip ? [`clip:${b.clip}`] : b.image ? [b.image] : [],
              ),
            ]
          : sceneBoard(i).nodes.flatMap((n) => (n.art ? [`art:${n.art}`] : [])),
      );
      if (scene.kind === "motion") refs.add(scene.motion);
      const previous = states[i - 1];
      if (scene.kind === "view" && previous?.kind === "view") refs.add(previous.end.image);
      return {
        images: Object.fromEntries(Object.entries(assets.images).filter(([id]) => refs.has(id))),
        hashes: Object.fromEntries(Object.entries(assets.hashes).filter(([id]) => refs.has(id))),
      };
    };
    const stillOverflows = new Set<string>();
    const boundaryFrames = new Map<number, string>();
    const load = async (i: number): Promise<string | undefined> => {
      const { scene, timing, sourceIndex } = sequence[i];
      if (scene.kind === "motion") return undefined;
      let previousFrame: string | undefined;
      if (
        storyboard.schema === 1 &&
        i > 0 &&
        scene.kind !== "text" &&
        (scene.kind === "code" || sequence[i - 1].scene.kind === "code")
      ) {
        previousFrame = boundaryFrames.get(i);
        if (!previousFrame) {
          await load(i - 1);
          await page.evaluate(
            (t) => (window as unknown as ScenePageWindow).__setTime(t),
            sequence[i - 1].timing.duration - 1 / 30,
          );
          previousFrame = `data:image/png;base64,${(await page.screenshot()).toString("base64")}`;
          boundaryFrames.set(i, previousFrame);
        }
      }
      const html =
        scene.kind === "text"
          ? textSceneHtml(scene, timing)
          : sceneHtml({
              board: sceneBoard(sourceIndex),
              schema: storyboard.schema,
              scene,
              previousFrame,
              state: states[sourceIndex],
              images: sceneAssets(sourceIndex).images,
              previousView:
                states[sourceIndex - 1]?.kind === "view"
                  ? (states[sourceIndex - 1] as ViewSceneState)
                  : undefined,
              timing: { ...timing, start: 0 },
              index: i,
              total: sequence.length,
              fadeFromBackground: sourceIndex === 0,
            });
      const htmlFile = join(work, `scene-${i}.html`);
      writeFileSync(htmlFile, html);
      const errors: string[] = [];
      const listener = (e: Error) => errors.push(e.message);
      page.on("pageerror", listener);
      await page.goto(pathToFileURL(htmlFile).href, { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      await page.evaluate(() => Promise.all([...document.images].map((image) => image.decode())));
      const overflows: string[] = [];
      const samples = [
        0,
        ...(scene.kind === "text" ? [0.4, timing.duration - 0.4] : []),
        ...timing.beats.flatMap((b) =>
          [b.start, b.start + 0.15, b.start + 0.4, b.start + 0.8, b.end - 1 / 30].filter(
            (t) => t < b.end,
          ),
        ),
      ];
      for (const time of samples)
        overflows.push(
          ...(await page.evaluate(async (t) => {
            const win = window as unknown as ScenePageWindow;
            await win.__setTime(t);
            return win.__overflows();
          }, time)),
        );
      await page.evaluate(() => (window as unknown as ScenePageWindow).__setTime(0));
      page.off("pageerror", listener);
      if (errors.length) throw new Error(errors.join(" / "));
      if (overflows.length) {
        if (!options.stills)
          throw new Error(`文字のはみ出し: ${[...new Set(overflows)].join(" / ")}`);
        for (const message of overflows) stillOverflows.add(`${scene.id}: ${message}`);
      }
      return html;
    };
    for (let i = 0; i < sequence.length; i++) await load(i);
    if (options.stills) {
      const dir = prepareSceneStills(options.out, topic.stageSlug, topic.id);
      const frames: { file: string; label: string }[] = [];
      for (let i = 0; i < sequence.length; i++) {
        await load(i);
        const { scene, timing, sourceIndex } = sequence[i];
        const motion =
          scene.kind === "motion" ? motionSceneProps(scene, timing, sourceIndex === 0) : undefined;
        const samples =
          scene.kind === "text"
            ? [
                {
                  time:
                    scene.id === "summary"
                      ? (timing.fadeOut?.start ?? timing.duration)
                      : timing.duration / 2,
                  label: scene.title,
                },
              ]
            : timing.beats.map((beat, j) => ({
                time: beat.end - 1 / 30,
                label: `${j + 1}　${beat.say}`,
              }));
        for (const [j, sample] of samples.entries()) {
          const name = `scene-${i + 1}-beat-${j + 1}.png`;
          if (motion) await renderMotionStill(motion, sample.time, join(dir, name), motionTopic);
          else {
            await page.evaluate(
              (t) => (window as unknown as ScenePageWindow).__setTime(t),
              sample.time,
            );
            await page.screenshot({ path: join(dir, name) });
          }
          frames.push({
            file: pathToFileURL(join(dir, name)).href,
            label: `${scene.id} · ${sample.label}`,
          });
        }
      }
      const sheet = join(work, "sheet.html");
      const safe = (s: string) =>
        s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
      writeFileSync(
        sheet,
        `<!doctype html><meta charset="utf-8"><style>${sceneFontCss}body{margin:0;padding:16px;background:#DDDDE2;font:500 18px/1.5 'Noto Sans JP';display:grid;grid-template-columns:repeat(3,640px);gap:16px}figure{margin:0;background:white}img{width:640px;height:360px;display:block}figcaption{padding:12px;min-height:66px}</style>${frames.map((f) => `<figure><img src="${safe(f.file)}"><figcaption>${safe(f.label)}</figcaption></figure>`).join("")}`,
      );
      await page.goto(pathToFileURL(sheet).href);
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      await page.screenshot({ path: join(dir, "contact-sheet.png"), fullPage: true });
      console.info(`${topic.stageSlug}/${topic.id}: 静止画 ${frames.length}枚 + 一覧画像`);
      if (stillOverflows.size)
        throw new Error(`文字のはみ出し:\n${[...stillOverflows].join("\n")}`);
      return;
    }
    if (!provider) throw new Error("音声プロバイダーがありません");
    const scenes = sequence.map(({ scene }) => scene);
    const pcms = await topicAudio(
      scenes,
      topic.readings,
      provider,
      lessonVideoTtsCacheDir(contentRoot),
      options.refreshAudio,
      `${topic.stageSlug}/${topic.id}`,
    );
    sequence = sceneVideoSequence(
      storyboard.scenes,
      sequence.flatMap(({ scene }, i) =>
        scene.kind === "text" ? [] : [pcms[i].map((p) => p.length / AUDIO_RATE)],
      ),
      { ...topic, summary: storyboard.summary },
      assets.context.clips,
      {
        title: pcms[0][0].length / AUDIO_RATE,
        summary:
          sequence.at(-1)?.scene.id === "summary"
            ? pcms.at(-1)?.map((p) => p.length / AUDIO_RATE)
            : undefined,
      },
      storyboard.schema,
      assets.images,
    );
    boundaryFrames.clear();
    const code = sceneGenerationCode();
    const motionCode = storyboard.scenes.some((scene) => scene.kind === "motion")
      ? sceneGenerationCode(true)
      : code;
    const clips: string[] = [],
      reports: unknown[] = [];
    for (let i = 0; i < sequence.length; i++) {
      const html = await load(i);
      const { scene, timing, sourceIndex } = sequence[i];
      const motion =
        scene.kind === "motion" ? motionSceneProps(scene, timing, sourceIndex === 0) : undefined;
      const previous = states[sourceIndex - 1];
      const state = scene.kind === "text" ? undefined : states[sourceIndex];
      const sfx = sceneSfxCues(
        scene,
        timing,
        previous?.kind === "view" ? previous.end.image : undefined,
        storyboard.schema,
        state,
        assets.images,
      );
      const sourceHash = sceneCacheHash({
        schema: storyboard.schema,
        version: GENERATOR_VERSION,
        board: scene.kind === "text" ? undefined : sceneBoard(sourceIndex),
        start: state?.start,
        ...(state?.kind === "code" && state.figure ? { figureStart: state.figure.start } : {}),
        assets: scene.kind === "text" ? {} : sceneAssets(sourceIndex).hashes,
        scene,
        timing: { ...timing, start: 0 },
        ...(motion ? { motion } : { html }),
        assetRoot: pathToFileURL(work).href,
        voice: provider.identity,
        speeches: sceneSpeeches(scene, topic.readings),
        audio: pcms[i],
        sfx,
        code: motion ? motionCode : code,
      });
      const destination = join(cache, sourceHash),
        clip = join(destination, "clip.mp4");
      let hit = existsSync(clip) && existsSync(join(destination, "poster.png"));
      if (hit) {
        try {
          hit =
            (await probeDuration(clip)) > 0 &&
            readFileSync(join(destination, "poster.png")).subarray(0, 8).toString("hex") ===
              "89504e470d0a1a0a";
        } catch {
          hit = false;
        }
      }
      if (!hit) {
        const wav = join(work, `audio-${i}.wav`),
          audio = join(work, `audio-${i}.m4a`);
        writeNarrationWav(
          wav,
          timing.duration,
          timing.beats.map((b, j) => ({ startSec: b.speechStart ?? b.start, pcm: pcms[i][j] })),
        );
        const sfxWav = sfx.length ? join(work, `sfx-${i}.wav`) : undefined;
        if (sfxWav)
          writeNarrationWav(
            sfxWav,
            timing.duration,
            storyboard.schema === 2
              ? [{ startSec: 0, pcm: mixSceneSfx(sfx, AUDIO_RATE, timing.duration) }]
              : sfx.map((cue) => ({
                  startSec: cue.at,
                  pcm: synthesizeSceneSfx(cue.kind, AUDIO_RATE),
                })),
          );
        await encodeNarration(wav, audio, {
          preventSilence: true,
          ...(sfxWav ? { sfxWav } : {}),
        });
        const pending = join(work, `clip-${i}.mp4`);
        const poster = join(work, `poster-${i}.png`);
        const posterTime = timing.fadeOut?.start ?? timing.duration;
        let shots: number;
        if (motion) {
          const frameDir = mkdtempSync(join(work, "motion-"));
          try {
            const frames = await renderMotionFrames(motion, frameDir, motionTopic);
            await encodeSceneFrames(
              frames,
              frameDir,
              timing.duration,
              audio,
              pending,
              timing.fadeOut,
            );
            shots = frames.length;
          } finally {
            rmSync(frameDir, { recursive: true, force: true });
          }
          await renderMotionStill(motion, posterTime, poster, motionTopic);
        } else {
          shots = await encodeScene(page, timing.duration, audio, pending, timing.fadeOut);
          await page.evaluate(
            (t) => (window as unknown as ScenePageWindow).__setTime(t),
            posterTime,
          );
          await page.screenshot({ path: poster });
        }
        mkdirSync(destination, { recursive: true });
        renameSync(pending, clip);
        copyFileSync(poster, join(destination, "poster.png"));
        console.info(`${topic.id}/${scene.id}: 作成 (${shots}枚撮影)`);
      } else console.info(`${topic.id}/${scene.id}: cache hit`);
      touchVideoCacheFile(clip);
      touchVideoCacheFile(join(destination, "poster.png"));
      clips.push(clip);
      reports.push({
        id: scene.id,
        startSec: timing.start,
        durationSec: timing.duration,
        hash: sourceHash,
        cached: hit,
      });
      if (scene.kind !== "text" && sourceIndex === storyboard.scenes.length - 1)
        await toPosterJpeg(join(destination, "poster.png"), join(work, "poster.jpg"));
    }
    const list = join(work, "concat.txt");
    writeFileSync(list, clips.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join("\n"));
    const video = join(work, "video.mp4");
    await runFfmpeg([
      "-f",
      "concat",
      "-safe",
      "0",
      "-i",
      list,
      "-c",
      "copy",
      "-movflags",
      "+faststart",
      video,
    ]);
    const duration = sequence.reduce((n, entry) => n + entry.timing.duration, 0);
    const report = {
      generatorVersion: GENERATOR_VERSION,
      ttsIdentity: provider.identity,
      durationSec: duration,
      probedDurationSec: await probeDuration(video),
      scenes: reports,
      loudness: await measureLoudness(video),
      warnings: issues.filter((i) => i.level === "warning"),
    };
    const captions = sceneCaptionsVtt(
      sequence.flatMap(({ scene, timing }) =>
        scene.kind === "text"
          ? []
          : [
              {
                timing,
                onDark: scene.beats.map((beat, index) => {
                  const spot = scene.kind === "view" ? scene.beats[index].spot : undefined;
                  return Boolean(beat.term || beat.dialog || spot?.length);
                }),
              },
            ],
      ),
    );
    // 検査・生成に成功した公開用のファイルを出力先へ移す。
    copyFileSync(video, join(out, "video.mp4"));
    copyFileSync(join(work, "poster.jpg"), join(out, "poster.jpg"));
    writeFileSync(join(out, "captions.vtt"), captions);
    writeFileSync(join(out, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
    console.info(`${topic.stageSlug}/${topic.id}: ${duration.toFixed(2)}秒`);
    return report;
  } finally {
    await context.close();
    rmSync(work, { recursive: true, force: true });
  }
}
export function collectSceneTopics(selectors: string[]): NarrationTopic[] {
  const topics = collectNarrationTopics(selectors);
  for (const selector of selectors) {
    const topicDir = existsSync(resolve(selector))
      ? resolve(selector)
      : resolve(contentRoot, selector);
    if (topics.some((topic) => topic.topicDir === topicDir)) continue;
    const slidesFile = join(topicDir, "slides.md");
    if (!existsSync(slidesFile) || !existsSync(join(topicDir, "video.json"))) continue;
    const slidesSource = readFileSync(slidesFile, "utf8");
    const fm = parseSlides(slidesSource);
    topics.push({
      stageSlug: "preview",
      courseTitle: fm.title,
      id: fm.id,
      title: fm.title,
      header: fm.header,
      takeaway: fm.takeaway,
      introduces: fm.introduces,
      requires: fm.requires,
      topicDir,
      narrationFile: join(topicDir, "narration.json"),
      slidesSource,
      docSection: "",
      readings: loadGlobalReadings(),
      priorVocabulary: [],
    });
  }
  return topics;
}

export async function buildSceneVideos(args: string[]) {
  const options = argumentsOf(args);
  const listed = collectSceneTopics(options.selectors);
  const selected = options.topicIds ? selectTopicsById(listed, options.topicIds) : listed;
  const topics = selected.filter((topic) => existsSync(join(topic.topicDir, "video.json")));
  if (options.topicIds) {
    const missing = selected
      .filter((topic) => !existsSync(join(topic.topicDir, "video.json")))
      .map((topic) => topic.id);
    if (missing.length > 0) throw new Error(`動画の対象ではありません: ${missing.join(", ")}`);
  }
  if (options.refreshAudio.length) {
    const known = new Set(
      topics.flatMap((topic) => {
        const { storyboard, issues } = parseStoryboard(
          JSON.parse(readFileSync(join(topic.topicDir, "video.json"), "utf8")),
        );
        if (!storyboard)
          throw new Error(`絵コンテの検査エラー: ${issues.map((i) => i.message).join(" / ")}`);
        return [
          "title",
          ...(storyboard.summary ? ["summary"] : []),
          ...storyboard.scenes.map((scene) => scene.id),
        ];
      }),
    );
    for (const id of options.refreshAudio)
      if (!known.has(id))
        throw new Error(`知らない場面のid: ${id}。--refresh-audio は ${REFRESH_AUDIO_SCOPE}`);
  }
  if (!topics.length) {
    console.info("video.json のあるトピックはありません");
    return;
  }
  // 素材がない場合は Chromium や TTS を準備する前に止める。
  for (const topic of topics) {
    const json = JSON.parse(readFileSync(join(topic.topicDir, "video.json"), "utf8"));
    const assets = storyboardAssets(contentRoot, topic.topicDir, json);
    const result = parseStoryboard(json, assets.context);
    if (
      !result.storyboard ||
      result.issues.some((i) => i.message.includes("イラストがまだありません"))
    )
      throw new Error(
        `${topic.stageSlug}/${topic.id}: ${result.issues.map((i) => `${i.level}: ${i.path}: ${i.message}`).join("\n")}`,
      );
  }
  // stills では provider を作らず、鍵を参照する処理も呼ばない。
  let provider: TtsProvider | undefined;
  if (!options.stills) {
    const voiceFile = JSON.parse(
      readFileSync(join(contentRoot, "narration/voice.json"), "utf8"),
    ) as { provider: TtsProviderName } & Partial<
      Record<TtsProviderName, Omit<VoiceConfig, "provider">>
    >;
    const name = options.tts ?? voiceFile.provider;
    provider = createTtsProvider({
      provider: name,
      ...voiceFile[name],
      ...(options.ttsModel ? { model: options.ttsModel } : {}),
    });
  }
  const browser = await chromium.launch(
    existsSync("/opt/pw-browsers/chromium") ? { executablePath: "/opt/pw-browsers/chromium" } : {},
  );
  const previews: SceneVideoPreviewItem[] = [];
  try {
    for (const topic of topics)
      try {
        const report = await buildSceneTopic(browser, options, topic, provider);
        if (report) {
          const { stageSlug, id, title } = topic;
          previews.push({ stageSlug, id, title, durationSec: report.durationSec });
        }
      } catch (e) {
        process.exitCode = 1;
        if (e instanceof QuotaExhaustedError) {
          console.error(
            `${topic.stageSlug}/${topic.id}: ${provider?.identity}: ${e.message}。--tts-model <別のモデル> で別のモデルを使えます`,
          );
          break;
        }
        console.error(`${topic.stageSlug}/${topic.id}: ${(e as Error).message}`);
      }
  } finally {
    await browser.close();
  }
  if (previews.length > 0) {
    const { sceneVideosPreviewHtml } = await import("./lib/video-preview-page.js");
    const previewPath = join(options.out, "scenes.html");
    writeFileSync(previewPath, sceneVideosPreviewHtml(previews));
    const serveDir = `'${options.out.replaceAll("'", "'\\''")}'`;
    console.info(
      `確認ページ: ${previewPath} （python3 -m http.server -d ${serveDir} を実行し、http://localhost:8000/scenes.html を開く）`,
    );
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  buildSceneVideos(process.argv.slice(2)).catch((e) => {
    console.error((e as Error).message);
    process.exitCode = 1;
  });
}
