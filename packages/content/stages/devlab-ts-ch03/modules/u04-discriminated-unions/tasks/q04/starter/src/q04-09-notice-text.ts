// 問9 お知らせを表示する
//
// | `type` | 本文の前に付ける文字列 |
// | --- | --- |
// | `"info"` | `"[情報]"` |
// | `"warning"` | `"[注意Lv2]"` の形。`2` の部分に `level` を入れる |
// | `"error"` | `"[エラー500]"` の形。`500` の部分に `code` を入れる |
//
// - 表の文字列と本文 `message` を半角スペース1つでつなぎます。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Notice` 型を使い、`type` で場合を分ける
//
// **例**
//
// ```ts
// noticeText({ type: "info", message: "更新しました" })
// → "[情報] 更新しました"
// ```
//
// 復習 問2、問6、03章Q01問7

export type Notice =
  | { type: "info"; message: string }
  | { type: "warning"; message: string; level: number }
  | { type: "error"; message: string; code: number };

export function noticeText() {}
