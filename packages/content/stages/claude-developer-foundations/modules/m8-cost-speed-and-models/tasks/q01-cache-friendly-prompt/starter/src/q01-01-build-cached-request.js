// 問1 キャッシュが効く順に並べる
//
// 社内の手引きに答えるアシスタントで、毎回同じ指示と資料をプロンプトキャッシュで使い回せるようにしてください。
//
// `buildCachedRequest(input)`
//
// `input` の値から、Messages API に送るリクエストを作ります。
//
// | 値 | 中身 | 変わるか |
// | --- | --- | --- |
// | `model`・`maxTokens` | モデル ID と出力の上限 | — |
// | `instructions` | 指示の文 | 毎回同じ |
// | `documents` | 資料の文の配列(空のこともある) | 毎回同じ |
// | `now`・`question` | 今の時刻と質問 | 毎回変わる |
// | `ttl` | キャッシュの期限。`"5m"`・`"1h"` か、省略 | — |
//
// - `model` と `max_tokens` を書きます。
// - `system` には、指示、資料の順に、1 つずつ `{ type: "text", text }` のブロックにして並べます。
// - `cache_control` は、毎回同じ部分の最後のブロック(資料がなければ指示のブロック)にだけ付けます。値は `{ type: "ephemeral" }` です。`ttl` が `"1h"` のときだけ `{ type: "ephemeral", ttl: "1h" }` にします。
// - `messages` は、`user` の発言 1 つです。`content` は `今の時刻: <now>`、空行、質問の順につないだ文字列にします。
// - 受け取った `documents` の配列は書き換えません。
//
// ```js
// const request = buildCachedRequest({ ...input, documents: ["手引き 第1章"] });
// request.system;
// // => [
// //   { type: "text", text: "社内の手引きだけを根拠に…" },
// //   { type: "text", text: "手引き 第1章", cache_control: { type: "ephemeral" } },
// // ]
// request.messages[0].content; // => "今の時刻: 2026-10-31 09:00\n\n交通費の申請の締め切りは…"
// ```

/**
 * 毎回同じ指示と資料をキャッシュで使い回せる形に、リクエストを組み立てる。
 * @param {{ model: string, maxTokens: number, instructions: string, documents: string[], now: string, question: string, ttl?: "5m" | "1h" }} input
 * @returns {{ model: string, max_tokens: number, system: object[], messages: object[] }}
 */
export function buildCachedRequest(input) {
  return {
    model: input.model,
    max_tokens: input.maxTokens,
    system: [
      { type: "text", text: input.instructions },
      ...input.documents.map((text) => ({ type: "text", text })),
    ],
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: `今の時刻: ${input.now}\n\n${input.question}`,
            cache_control: { type: "ephemeral" },
          },
        ],
      },
    ],
  };
}
