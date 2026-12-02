// 問1 会話の履歴からリクエストを作る
//
// これまでの発言を残したまま、新しい問い合わせを Messages API に送る本文を作ってください。
//
// `buildRequest(history, userText, options)`
//
// これまでのやり取り `history` と、利用者の新しい発言 `userText` から、Messages API のリクエストを返します。
//
// - `messages` は、`history` のあとに新しい発言を `{ role: "user", content: userText }` として足した配列にします。
// - 役割の指示 `options.system` は `system` に置き、`messages` に混ぜません。
// - `model` と `max_tokens` には `options.model` と `options.maxTokens` を入れます。
// - 渡された `history` の配列は書き換えません(呼び出し側が同じ履歴を使い続けるため)。
//
// ```js
// buildRequest(
//   [
//     { role: "user", content: "注文の状況を教えて" },
//     { role: "assistant", content: "注文番号を教えてください" },
//   ],
//   "A-1024 です",
//   { model: "claude-opus-5-5", system: "あなたは社内ヘルプデスクの担当者です", maxTokens: 1024 },
// );
// // => {
// //   model: "claude-opus-5-5",
// //   max_tokens: 1024,
// //   system: "あなたは社内ヘルプデスクの担当者です",
// //   messages: [ …それまでの 2 件, { role: "user", content: "A-1024 です" } ],
// // }
// ```

/**
 * 会話の履歴と新しい発言から、Messages API に送るリクエストを組み立てる。
 * @param {{ role: "user" | "assistant", content: string }[]} history これまでのやり取り
 * @param {string} userText 利用者の新しい発言
 * @param {{ model: string, system: string, maxTokens: number }} options
 * @returns {object} Messages API のリクエスト
 */
export function buildRequest(history, userText, options) {
  return {
    model: options.model,
    max_tokens: options.maxTokens,
    messages: [],
  };
}
