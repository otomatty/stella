// 問2 キャッシュの使用量を読む
//
// API の応答から、キャッシュを読み込めたかと、入力に使ったトークンの合計を確認できるようにしてください。
//
// `readCacheUsage(usage)`
//
// 応答の `usage` から、キャッシュの効き方を読み取ります。
//
// - `read` は `cache_read_input_tokens`、`written` は `cache_creation_input_tokens`、`uncached` は `input_tokens` です。キャッシュの値が `null` か省略なら 0 とします。
// - `totalInput` は、入力の合計(3 つの和)です。
// - `status` は、読み込みがあれば `"hit"`、読み込みがなく書き込みがあれば `"write"`、どちらもなければ `"none"` です。
//
// 例: readCacheUsage({ input_tokens: 7, cache_read_input_tokens: 20 })
// → { read: 20, written: 0, uncached: 7, totalInput: 27, status: "hit" }

/**
 * 応答の usage から、キャッシュの効き方を読み取る。
 * @param {{ input_tokens: number, cache_creation_input_tokens?: number | null, cache_read_input_tokens?: number | null }} usage
 * @returns {{ totalInput: number, read: number, written: number, uncached: number, status: "hit" | "write" | "none" }}
 */
export function readCacheUsage(usage) {
  return {
    totalInput: usage.input_tokens,
    read: usage.cache_read_input_tokens,
    written: usage.cache_creation_input_tokens,
    uncached: usage.input_tokens,
    status: "hit",
  };
}
