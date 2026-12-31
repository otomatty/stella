// 問6 支払い方法を表示する
//
// | `method` | 返す値 |
// | --- | --- |
// | `"cash"` | `"現金"` |
// | `"card"` | `"カード（末尾1234）"` の形。`1234` の部分に `cardNumber` の末尾4文字を入れる |
// | `"bank"` | `"振込（みらい銀行）"` の形。銀行名には `bankName` を入れる |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Payment` 型を使い、`method` で場合を分ける
//
// **例**
//
// ```ts
// paymentLabel({ method: "card", cardNumber: "4111111111111234" })
// → "カード（末尾1234）"
// ```
//
// 復習 問2、問4、03章Q02問4

export type Payment =
  | { method: "cash" }
  | { method: "card"; cardNumber: string }
  | { method: "bank"; bankName: string };

export function paymentLabel() {}
