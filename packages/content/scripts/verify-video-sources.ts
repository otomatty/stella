import { existsSync, readFileSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { mapSourcePages } from "../src/source-links.js";
import { readSourceRegistry } from "../src/source-references.js";
import {
  checkSceneSources,
  closestSentence,
  containsQuote,
  MAX_SCENES_PER_SUPPORT_REQUEST,
  parseSupportBatchResponse,
  quoteHash,
  quoteIsVerified,
  readQuoteChecks,
  sceneSupportHash,
  sceneSupportInput,
  SUPPORT_BATCH_SYSTEM,
  supportBatchInput,
  supportBatchResponseSchema,
  writeQuoteChecks,
  type QuoteCheck,
  type SceneCheck,
  type SupportRequest,
} from "../src/video-sources.js";
import { parseStoryboard } from "../src/video-storyboard.js";
import {
  generate,
  DEFAULT_VIDEO_REVIEW_MODEL,
  formatUsage,
  readUsage,
  supportsThinkingLevel,
  USAGE_FIELDS,
} from "./polish-video.js";
import { storyboardAssets } from "./lib/storyboard-assets.js";
import { createQuotePageReader, type QuotePageReader } from "./lib/source-quote-pages.js";
import { videoSourceEvidence } from "./lib/video-source-evidence.js";

const contentRoot = fileURLToPath(new URL("..", import.meta.url));
export async function verifyVideoSources(
  args: string[],
  options: {
    root?: string;
    reader?: QuotePageReader;
    judge?: (request: SupportRequest) => Promise<unknown>;
    model?: string;
    log?: (message: string) => void;
    now?: () => Date;
  } = {},
): Promise<number> {
  const root = resolve(options.root ?? contentRoot);
  const selectors = args.filter((arg) => arg !== "--");
  if (!selectors.length) throw new Error("絵コンテのフォルダーを1つ以上指定してください");
  const log = options.log ?? console.info;
  const now = () => (options.now?.() ?? new Date()).toISOString();
  const registry = readSourceRegistry(root);
  const recordFile = join(root, "sources/quote-checks.json");
  const checks = readQuoteChecks(recordFile);
  const jobs = [
    ...new Set(
      selectors.map((arg) => {
        const direct = resolve(arg);
        const directory = existsSync(join(direct, "video.json")) ? direct : resolve(root, arg);
        const local = relative(root, directory);
        if (
          isAbsolute(local) ||
          local === ".." ||
          local.startsWith("../") ||
          local.startsWith("..\\")
        )
          throw new Error("絵コンテは packages/content の下を指定してください");
        return join(directory, "video.json");
      }),
    ),
  ].map((file) => {
    const raw = JSON.parse(readFileSync(file, "utf8"));
    const assets = storyboardAssets(root, dirname(file), raw);
    const parsed = parseStoryboard(raw, assets.context);
    if (!parsed.storyboard)
      throw new Error(
        `${file}: ${parsed.issues
          .filter((i) => i.level === "error")
          .map((i) => `${i.path}: ${i.message}`)
          .join(" / ")}`,
      );
    const sb = parsed.storyboard;
    if (sb.schema !== 2) throw new Error(`${file}: schema 2 の絵コンテを指定してください`);
    const errors = checkSceneSources(sb, registry, assets.context).filter(
      (i) => i.level === "error",
    );
    if (errors.length)
      throw new Error(`${file}: ${errors.map((i) => `${i.path}: ${i.message}`).join(" / ")}`);
    const captureImages = new Map<string, string>();
    return {
      sb,
      file: relative(root, file).replaceAll("\\", "/"),
      evidence: videoSourceEvidence(root, dirname(file), sb, captureImages),
      captureImages,
    };
  });
  const byUrl = new Map<string, { ref: string; quote: string; location: string }[]>();
  for (const job of jobs)
    for (const scene of job.sb.scenes)
      for (const source of scene.sources ?? []) {
        if (!("ref" in source)) continue;
        const url = registry.get(source.ref)?.url;
        if (!url) throw new Error(`未登録の出典: ${source.ref}`);
        const entries = byUrl.get(url) ?? [];
        entries.push({ ...source, location: `${job.file}:${scene.id}` });
        byUrl.set(url, entries);
      }
  let failed = false;
  const reader = options.reader ?? createQuotePageReader();
  try {
    await mapSourcePages([...byUrl], async ([url, entries]) => {
      log(`ページの引用を確認: ${url}`);
      let page: Awaited<ReturnType<QuotePageReader["read"]>>;
      try {
        page = await reader.read(url, [...new Set(entries.map((e) => e.quote))]);
      } catch (error) {
        page = { text: "", method: "fetch", error: String(error) };
      }
      for (const entry of entries) {
        const result: QuoteCheck["result"] = page.error
          ? "unavailable"
          : containsQuote(page.text, entry.quote)
            ? "found"
            : "missing";
        const check: QuoteCheck = {
          ref: entry.ref,
          url,
          quoteHash: quoteHash(entry.quote),
          checkedAt: now(),
          method: page.method,
          result,
        };
        checks.quotes = checks.quotes.filter(
          (q) => !(q.ref === check.ref && q.quoteHash === check.quoteHash),
        );
        if (result === "found") checks.quotes.push(check);
        if (result !== "found") {
          failed = true;
          log(
            `${entry.location}: ${entry.ref}: ${page.error ?? "引用が見つかりません"}\n引用: ${entry.quote}\n近い文: ${closestSentence(page.text, entry.quote) || "本文を取得できませんでした"}`,
          );
        }
      }
    });
  } finally {
    // ブラウザーの終了に失敗しても、取得できた確認記録を失わない。
    writeQuoteChecks(recordFile, checks);
    await reader.close();
  }
  const model = options.model ?? process.env.VIDEO_POLISH_MODEL ?? DEFAULT_VIDEO_REVIEW_MODEL;
  if (!/^[A-Za-z0-9._-]+$/.test(model)) throw new Error("不正なモデルIDです");
  const key = process.env.GEMINI_API_KEY;
  const totalUsage = readUsage();
  let usageCalls = 0;
  let usageSucceeded = 0;
  let judgedScenes = 0;
  const judge =
    options.judge ??
    (key
      ? async (request: SupportRequest) => {
          const thinking = process.env.VIDEO_POLISH_THINKING ?? "low";
          if (!["minimal", "low", "medium", "high"].includes(thinking))
            throw new Error("VIDEO_POLISH_THINKING が不正です");
          usageCalls += 1;
          const response = await generate(
            model,
            key,
            request,
            supportsThinkingLevel(model)
              ? (thinking as "minimal" | "low" | "medium" | "high")
              : undefined,
            supportBatchResponseSchema,
            request.images,
          );
          usageSucceeded += 1;
          for (const field of USAGE_FIELDS) totalUsage[field] += response.usage[field];
          return response.rawResponse;
        }
      : undefined);
  try {
    for (const job of jobs) {
      const pending: {
        scene: (typeof job.sb.scenes)[number];
        base: Pick<SceneCheck, "storyboard" | "scene" | "contentHash" | "checkedAt">;
      }[] = [];
      const save = (check: SceneCheck) => {
        checks.scenes = checks.scenes.filter(
          (s) => !(s.storyboard === job.file && s.scene === check.scene),
        );
        checks.scenes.push(check);
        writeQuoteChecks(recordFile, checks);
      };
      for (const scene of job.sb.scenes) {
        const input = sceneSupportInput(job.sb, scene, registry, job.evidence[scene.id]);
        const contentHash = sceneSupportHash(job.sb, scene, registry, job.evidence[scene.id]);
        const base = { storyboard: job.file, scene: scene.id, contentHash, checkedAt: now() };
        const check: SceneCheck = { ...base, result: "unjudged", unsupported: [] };
        const sources = scene.sources ?? [];
        const previous = checks.scenes.findLast(
          (s) => s.storyboard === job.file && s.scene === scene.id,
        );
        if (!sources.length) check.reason = "sources がありません";
        else if (sources.some((s) => "capture" in s && s.capture.startsWith("clip:")))
          check.reason = "動画素材 clip は判定の対象外です";
        else if (
          [...sources, ...input.previousSources].some(
            (s) => "ref" in s && !quoteIsVerified(s, registry, checks),
          )
        )
          check.reason = "引用の存在を確認できませんでした";
        else if (
          previous?.contentHash === contentHash &&
          previous.result === "passed" &&
          previous.model === model
        ) {
          log(`${job.file}:${scene.id}: 判定済みの記録を使用`);
          continue;
        } else if (!judge) check.reason = "GEMINI_API_KEY がありません";
        else {
          pending.push({ scene, base });
          continue;
        }
        if (check.result === "unjudged")
          log(`${job.file}:${scene.id}: 判定していない (${check.reason})`);
        save(check);
      }
      if (!judge) continue;
      for (let offset = 0; offset < pending.length; offset += MAX_SCENES_PER_SUPPORT_REQUEST) {
        const chunk = pending.slice(offset, offset + MAX_SCENES_PER_SUPPORT_REQUEST);
        const judgeSceneIds = chunk.map((item) => item.scene.id);
        const batch = supportBatchInput(job.sb, judgeSceneIds, registry, job.evidence);
        log(`${job.file}: ${model} で ${chunk.length} 場面の根拠をまとめて判定`);
        const images: SupportRequest["images"] = batch.images.map((name) => ({
          mimeType: "image/png" as const,
          data: job.captureImages.get(name) as string,
        }));
        judgedScenes += chunk.length;
        try {
          const judged = parseSupportBatchResponse(
            await judge({ system: SUPPORT_BATCH_SYSTEM, user: JSON.stringify(batch), images }),
            judgeSceneIds,
          );
          for (const item of chunk) {
            const unsupported = judged.get(item.scene.id);
            if (!unsupported) throw new Error(`AI の応答に場面がありません: ${item.scene.id}`);
            const check: SceneCheck = {
              ...item.base,
              model,
              result: unsupported.length ? "failed" : "passed",
              unsupported,
            };
            if (check.result === "failed") {
              failed = true;
              for (const claim of check.unsupported)
                log(
                  `${job.file}:${item.scene.id}: 支えられていない主張: ${claim.claim}\n理由: ${claim.reason}`,
                );
            }
            save(check);
          }
        } catch (error) {
          failed = true;
          const reason = `AI の判定に失敗: ${(error as Error).message}`;
          for (const item of chunk) {
            const check: SceneCheck = {
              ...item.base,
              result: "unjudged",
              unsupported: [],
              reason,
            };
            log(`${job.file}:${item.scene.id}: 判定していない (${check.reason})`);
            save(check);
          }
        }
      }
    }
  } finally {
    if (usageCalls > 0) {
      const failures = usageCalls - usageSucceeded;
      const label =
        failures > 0
          ? `${usageCalls} 回 (${judgedScenes} 場面、うち失敗 ${failures} 回。使用量は成功したぶんだけ)`
          : `${usageCalls} 回 (${judgedScenes} 場面)`;
      log(`AI の判定 ${label}: ${formatUsage(model, totalUsage)}`);
    }
  }
  return failed ? 1 : 0;
}
if (import.meta.main)
  verifyVideoSources(process.argv.slice(2))
    .then((code) => {
      process.exitCode = code;
    })
    .catch((error) => {
      console.error((error as Error).message);
      process.exitCode = 1;
    });
