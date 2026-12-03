import { describe, expect, test } from "vitest";
import { buildParams, readResult } from "../src/q04-01-read-proofreading.js";

describe("buildParams", () => {
  test("普段の校閲は medium と 4096 で、原稿を user の発言に入れる", () => {
    const params = buildParams({ effort: "medium", text: "夏号の原稿です。" });
    expect(params).toEqual({
      model: "claude-opus-5-5",
      max_tokens: 4096,
      output_config: { effort: "medium" },
      system: "社内報を校閲し、直す箇所と理由を示してください。",
      messages: [{ role: "user", content: "夏号の原稿です。" }],
    });
  });

  test("念入りな校閲は high のまま上限を 8192 にする", () => {
    const params = buildParams({ effort: "high", text: "特集号の原稿です。" });
    expect(params.max_tokens).toBe(8192);
    expect(params.output_config).toEqual({ effort: "high" });
  });
});

describe("readResult", () => {
  test("自然に終わった応答は本文だけを順につないで完成とする", () => {
    const result = readResult({
      stop_reason: "end_turn",
      usage: { output_tokens: 2810 },
      content: [
        { type: "thinking", thinking: "表記を調べる。" },
        { type: "text", text: "見出しを直してください。" },
        { type: "text", text: "表記を統一できます。" },
      ],
    });
    expect(result).toEqual({
      status: "complete",
      text: "見出しを直してください。表記を統一できます。",
    });
  });

  test("上限に達した応答は途中の本文を残して未完了にする", () => {
    const result = readResult({
      stop_reason: "max_tokens",
      usage: { output_tokens: 4096 },
      content: [
        { type: "thinking", thinking: "" },
        { type: "text", text: "見出しを『" },
      ],
    });
    expect(result).toEqual({ status: "incomplete", text: "見出しを『" });
  });

  test("本文がまだない場合でも、上限で止まれば未完了にする", () => {
    const result = readResult({
      stop_reason: "max_tokens",
      usage: { output_tokens: 8192 },
      content: [{ type: "thinking", thinking: "" }],
    });
    expect(result).toEqual({ status: "incomplete", text: "" });
  });
});
