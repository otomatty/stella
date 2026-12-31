// 問7 支払い方法ごとに確認が必要な情報を表示する
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `needsConfirmation`
//
// 支払いの確認が必要かを返します。
//
// | `method` | 返す値 |
// | --- | --- |
// | `"card"` または `"bank"` | `true` |
// | `"cash"` | `false` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Payment` 型を使い、`method` で場合を分ける
//
// **例**
//
// ```ts
// needsConfirmation({ method: "cash" })
// → false
// ```
//
// ## 2. `confirmationText`
//
// 支払いの確認に使う文字列を返します。
//
// ```ts
// confirmationText(payment: Payment): string
// ```
//
// | `method` | 返す値 |
// | --- | --- |
// | `"card"` | `"確認："` にカード番号の末尾4文字を続けた文字列 |
// | `"bank"` | `"確認："` に銀行名を続けた文字列 |
//
// 1. `needsConfirmation` が `false` なら `"不要"` を返します。
// 2. 確認が必要なら、支払い方法に応じて表の文字列を返します。
//
// - カード番号は4文字以上です。
//
// **例**
//
// ```ts
// confirmationText({ method: "card", cardNumber: "12340042" })
// → "確認：0042"
// ```
//
// 復習 問4、問6、03章Q02問3

export type Payment =
  | { method: "cash" }
  | { method: "card"; cardNumber: string }
  | { method: "bank"; bankName: string };

export function needsConfirmation() {}
