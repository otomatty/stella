// 問6 支払い方法を表示する
// 次の関数を書く。引数と戻り値に型注釈を付ける。Payment 型は定義済み。
//
// 型 Payment
//   method で現金、カード、振込を見分ける。
//
// paymentLabel
//   引数: payment（Payment）
//   戻り値: string
//     method が "cash" → "現金"
//     method が "card" → "カード（末尾0007）" の形
//     method が "bank" → bankName を入れて "振込（みらい銀行）" の形
//   条件: カード番号の末尾4文字を使い、先頭の 0 も残す
//   例: paymentLabel({ method: "card", cardNumber: "99990007" }) → "カード（末尾0007）"
//
// 復習 問2、問4、03章Q02問4

export type Payment =
  | { method: "cash" }
  | { method: "card"; cardNumber: string }
  | { method: "bank"; bankName: string };

export function paymentLabel() {}
