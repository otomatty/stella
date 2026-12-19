// 問7 card か bank なら true（確認が要る）
//     例: needsConfirmation({ method: "cash" }) → false
// 引数と戻り値に型注釈を付ける。
// 定義済みの Payment 型を使い、method で場合を分ける。
//
// 追加する関数も同じファイルから export します。
// confirmationText(payment: Payment): string
// needsConfirmation が false なら「不要」。確認が必要な場合は支払い方法を見分け、
// カードなら番号の末尾4文字を、銀行なら銀行名を「確認：」の後ろに付けます。番号は4文字以上です。
// 例　confirmationText({method:"card",cardNumber:"12340042"}) → "確認：0042"
//
// 復習　問4、問6、03章Q02問3

export type Payment =
  | { method: "cash" }
  | { method: "card"; cardNumber: string }
  | { method: "bank"; bankName: string };

export function needsConfirmation() {}
