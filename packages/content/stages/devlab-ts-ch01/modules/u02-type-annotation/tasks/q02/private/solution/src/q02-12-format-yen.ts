// 問12 金額を3桁ごとのカンマ区切りにし、「円」を付ける
//     例: formatYen(1234) → "1,234円"
// 戻り値には型注釈を付けてください。
export function formatYen(amount: number): string {
  return `${amount.toLocaleString("ja-JP")}円`;
}

export function taxLabel(price: number, quantity: number): string {
  const total = price * quantity;
  const tax = Math.floor(total * 0.1);
  return formatYen(total + tax);
}
