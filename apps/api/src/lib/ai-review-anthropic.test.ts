import { afterEach, expect, it, vi } from "vitest";
import { callAiReview } from "./ai-review-completion.js";

afterEach(() => vi.unstubAllGlobals());

it("書き方の確認は既定で Claude Sonnet 5.6 に構造化出力を求める", async () => {
  const requests: Request[] = [];
  const model = "claude-sonnet-5-6";
  const output = { decision: "accept" };
  const schema = {
    type: "object",
    properties: { decision: { type: "string" } },
    required: ["decision"],
    additionalProperties: false,
  };
  vi.stubGlobal("fetch", async (url: string | URL | Request, init?: RequestInit) => {
    requests.push(new Request(url, init));
    return Response.json({
      id: "msg_test",
      type: "message",
      role: "assistant",
      model,
      content: [{ type: "text", text: JSON.stringify(output) }],
      stop_reason: "end_turn",
      usage: { input_tokens: 15, output_tokens: 7 },
    });
  });
  const result = await callAiReview(
    { ANTHROPIC_API_KEY: "test-key", CLOUDFLARE_ACCOUNT_ID: "account", AI_GATEWAY_ID: "gateway" },
    {
      system: [{ type: "text", text: "書き方を確認" }],
      messages: [{ role: "user", content: [{ type: "text", text: "提出" }] }],
    },
    schema,
    JSON.parse,
    1000,
  );

  expect(requests).toHaveLength(1);
  expect(requests[0].url).toBe(
    "https://gateway.ai.cloudflare.com/v1/account/gateway/anthropic/v1/messages",
  );
  expect(await requests[0].json()).toMatchObject({
    model,
    output_config: { format: { type: "json_schema", schema } },
  });
  expect(result).toMatchObject({ ok: true, provider: "anthropic", model, output });
});
