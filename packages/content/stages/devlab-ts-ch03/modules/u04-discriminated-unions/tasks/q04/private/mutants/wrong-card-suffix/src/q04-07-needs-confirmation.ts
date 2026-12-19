// 問7 card か bank なら true（確認が要る）
//     例: needsConfirmation({ method: "cash" }) → false
// 引数と戻り値に型注釈を付ける。
// 定義済みの Payment 型を使い、method で場合を分ける。

export type Payment =
  | { method: "cash" }
  | { method: "card"; cardNumber: string }
  | { method: "bank"; bankName: string };

export function needsConfirmation(payment: Payment): boolean {
  return payment.method !== "cash";
}

export function confirmationText(payment: Payment): string {
  if (!needsConfirmation(payment)) {
    return "不要";
  }
  if (payment.method === "card") {
    return `確認：${payment.cardNumber.slice(-3)}`;
  }
  return payment.method === "bank" ? `確認：${payment.bankName}` : "不要";
}
