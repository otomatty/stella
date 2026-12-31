// 問8 カード番号の末尾を取り出し、支払い方法を表示する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Payment 型は定義済み。
//
// 型 Payment
//   method で現金、カード、振込を見分ける。
//
// 1. lastFour
//   引数: payment（Payment）
//   戻り値: string | undefined
//     method が "card" → カード番号の末尾4桁（0 も残す）
//     それ以外 → undefined
//   例: lastFour({ method: "card", cardNumber: "4111111111111234" }) → "1234"
//
// 2. cardLabel
//   引数: payment（Payment）
//   戻り値: string
//     カード → "****" に lastFour の結果をつないだ文字列
//     振込 → 銀行名だけ
//     現金 → "現金"
//   例: cardLabel({ method: "card", cardNumber: "12340001" }) → "****0001"
//
// 復習 問6、問7、01章Q05問15、03章Q03問5

export type Payment =
  | { method: "cash" }
  | { method: "card"; cardNumber: string }
  | { method: "bank"; bankName: string };

export function lastFour() {}
