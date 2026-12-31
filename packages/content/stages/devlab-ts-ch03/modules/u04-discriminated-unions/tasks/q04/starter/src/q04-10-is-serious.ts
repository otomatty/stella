// 問10 error なら true
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `isSerious`
//
// お知らせが重要かを返します。
//
// | 受け取るお知らせ | 返す値 |
// | --- | --- |
// | `type` が `"error"` | `true` |
// | `type` が `"warning"` で、`level` が `3` 以上 | `true` |
// | `type` が `"warning"` で、`level` が `3` 未満 | `false` |
// | `type` が `"info"` | `false` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Notice` 型を使い、`type` で場合を分ける
//
// **例**
//
// ```ts
// isSerious({ type: "warning", message: "x", level: 3 })
// → true
// ```
//
// ## 2. `attention`
//
// 重要なお知らせの本文を配列で返します。
//
// ```ts
// attention(notices: readonly Notice[]): string[]
// ```
//
// - `isSerious` が `true` のものだけを選びます。
// - 本文の前後の空白を取り除きます。
// - 本文は入力順に並べます。
//
// **例**
//
// ```ts
// attention([
//   { type: "warning", level: 2, message: "軽" },
//   { type: "error", code: 0, message: " 重大 " },
//   { type: "warning", level: 3, message: "中" },
// ])
// → ["重大", "中"]
// ```
//
// 復習 問7、問9、03章Q01問12、03章Q02問17

export type Notice =
  | { type: "info"; message: string }
  | { type: "warning"; message: string; level: number }
  | { type: "error"; message: string; code: number };

export function isSerious() {}
