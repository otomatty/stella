// 問8 card ならカード番号の末尾4桁、それ以外は undefined を返す
//     例: lastFour({ method: "card", cardNumber: "4111111111111234" }) → "1234"
// 引数と戻り値に型注釈を付ける。
// 定義済みの Payment 型を使い、method で場合を分ける。

export type Payment =
  | { method: "cash" }
  | { method: "card"; cardNumber: string }
  | { method: "bank"; bankName: string };

export function lastFour(payment: Payment): string | undefined {
  if (payment.method === "card") {
    return payment.cardNumber.slice(-4);
  }
  return undefined;
}

export function cardLabel(payment: Payment): string {
  const digits = lastFour(payment);
  if (digits !== undefined) {
    return `****${digits}`;
  }
  return payment.method === "bank" ? payment.bankName : "現金";
}
