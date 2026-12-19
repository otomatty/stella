// 問20 在庫が 0 なら "在庫なし"、5 以下なら "残りわずか"、それ以外は "在庫あり"
//     例: stockStatus(3) → "残りわずか"
// 引数と戻り値に型注釈を付けます。
// if-else 文で分けます。短い場合は三項演算子でも構いません。
export function stockStatus(stock: number): "在庫あり" | "残りわずか" | "在庫なし" {
  if (stock === 0) {
    return "在庫なし";
  }
  if (stock <= 5) {
    return "残りわずか";
  }
  return "在庫あり";
}

export function delivery(
  stock: number,
  count: number,
  price: number,
  hour: number,
  member: boolean,
): { status: string; fee: number; total: number } {
  if (count <= 0 || count > stock) {
    throw new Error("注文数が不正です");
  }
  const subtotal = count * price;
  let fee = 500;
  if (member || subtotal >= 5000) {
    fee = 0;
  } else if (hour >= 22 || hour < 5) {
    fee = Math.round(fee * 1.2);
  }
  return { status: stockStatus(stock - count), fee, total: subtotal + fee };
}
