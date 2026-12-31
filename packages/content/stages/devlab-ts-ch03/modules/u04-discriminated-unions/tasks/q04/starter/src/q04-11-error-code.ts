// 問11 error なら code、それ以外は undefined を返す
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `errorCode`
//
// | `type` | 返す値 |
// | --- | --- |
// | `"error"` | `code` |
// | それ以外 | `undefined` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Notice` 型を使い、`type` で場合を分ける
//
// **例**
//
// ```ts
// errorCode({ type: "error", message: "x", code: 404 })
// → 404
// ```
//
// ## 2. `uniqueCodes`
//
// エラーコードを重複のない配列にして返します。
//
// ```ts
// uniqueCodes(notices: readonly Notice[]): number[]
// ```
//
// - `errorCode` が返した値から、`undefined` を除きます。
// - 同じコードが複数あれば、2回目以降を除きます。
// - 最初に現れた順に並べます。
// - `0` もコードとして残します。
//
// **例**
//
// ```ts
// uniqueCodes([
//   { type: "error", message: "a", code: 0 },
//   { type: "warning", level: 4, message: "b" },
//   { type: "error", message: "c", code: 3 },
//   { type: "error", message: "d", code: 0 },
// ])
// → [0, 3]
// ```
//
// 復習 問8、問9、問10、02章Q05問14、03章Q03問12

export type Notice =
  | { type: "info"; message: string }
  | { type: "warning"; message: string; level: number }
  | { type: "error"; message: string; code: number };

export function errorCode() {}
