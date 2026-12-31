import { isRecord } from "../../src/video-shots";
import { RetryableError, withRetry } from "./tts";

export async function generateGeminiArt(model: string, body: unknown): Promise<Buffer> {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key)
    throw new Error(
      "GEMINI_API_KEY が設定されていません。生成せずに確認するには --dry-run を付けてください",
    );
  const data: unknown = await withRetry("イラスト生成", async () => {
    let res: Response;
    try {
      res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": key },
          body: JSON.stringify(body),
          signal: AbortSignal.timeout(120_000),
        },
      );
    } catch {
      throw new RetryableError("通信に失敗しました");
    }
    if (res.status === 429 || res.status >= 500) {
      await res.body?.cancel();
      throw new RetryableError(`HTTP ${res.status}`);
    }
    if (!res.ok) {
      await res.body?.cancel();
      throw new Error(`イラスト生成に失敗しました (HTTP ${res.status})`);
    }
    try {
      return await res.json();
    } catch {
      throw new RetryableError("応答の受信に失敗しました");
    }
  });
  const candidates = isRecord(data) && Array.isArray(data.candidates) ? data.candidates : [];
  const content = isRecord(candidates[0]) ? candidates[0].content : undefined;
  const parts = isRecord(content) && Array.isArray(content.parts) ? content.parts : [];
  const image = parts
    .filter(isRecord)
    .map((p) => p.inlineData)
    .find(
      (p) =>
        isRecord(p) &&
        typeof p.mimeType === "string" &&
        p.mimeType.startsWith("image/") &&
        typeof p.data === "string",
    );
  if (!isRecord(image) || typeof image.data !== "string" || !image.data)
    throw new Error("応答に画像がありません");
  return Buffer.from(image.data, "base64");
}
