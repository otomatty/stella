// 問7 支払いの確認が必要か調べ、確認内容を表示する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Payment 型は定義済み。
//
// 型 Payment
//   method で現金、カード、振込を見分ける。
//
// 1. needsConfirmation
//   引数: payment（Payment）
//   戻り値: boolean
//     method が "card" か "bank" → true
//     method が "cash" → false
//   例: needsConfirmation({ method: "cash" }) → false
//
// 2. confirmationText
//   引数: payment（Payment） ※ カード番号は4文字以上
//   戻り値: string
//     needsConfirmation が false → "不要"
//     確認が必要で method が "card" → "確認：" に番号の末尾4文字をつなぐ
//     確認が必要で method が "bank" → "確認：" に銀行名をつなぐ
//   条件: カード番号の末尾4文字にある 0 も残す
//   例: confirmationText({ method: "card", cardNumber: "12340042" }) → "確認：0042"
//
// 復習 問4、問6、03章Q02問3

export type Payment =
  | { method: "cash" }
  | { method: "card"; cardNumber: string }
  | { method: "bank"; bankName: string };

export function needsConfirmation() {}
