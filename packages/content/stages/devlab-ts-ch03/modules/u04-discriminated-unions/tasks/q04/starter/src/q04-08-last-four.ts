// 問8 card ならカード番号の末尾4桁、それ以外は undefined を返す
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `lastFour`
//
// カード番号の末尾4桁を文字列で返します。
//
// | `method` | 返す値 |
// | --- | --- |
// | `"card"` | `cardNumber` の末尾4桁 |
// | それ以外 | `undefined` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Payment` 型を使い、`method` で場合を分ける
//
// **例**
//
// ```ts
// lastFour({ method: "card", cardNumber: "4111111111111234" })
// → "1234"
// ```
//
// ## 2. `cardLabel`
//
// 支払い方法に合わせた表示用の文字列を返します。
//
// ```ts
// cardLabel(payment: Payment): string
// ```
//
// | 支払い方法 | 返す値 |
// | --- | --- |
// | カード（`lastFour` が `undefined` でない） | `"****"` に `lastFour` が返した4桁を続けた文字列 |
// | 振込 | 銀行名だけ |
// | 現金 | `"現金"` |
//
// **例**
//
// ```ts
// cardLabel({ method: "card", cardNumber: "12340001" })
// → "****0001"
// ```
//
// 復習 問6、問7、01章Q05問15、03章Q03問5

export type Payment =
  | { method: "cash" }
  | { method: "card"; cardNumber: string }
  | { method: "bank"; bankName: string };

export function lastFour() {}
