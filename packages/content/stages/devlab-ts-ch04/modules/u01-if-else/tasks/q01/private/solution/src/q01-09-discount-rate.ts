// 問9 合計が 10000円以上なら 0.1、5000円以上なら 0.05、それ未満は 0 を返す
//     例: discountRate(6000) → 0.05
// 引数と戻り値に型注釈を付けます。
// if-else 文で分けます。短い場合は三項演算子でも構いません。
export function discountRate(total: number): number {
  if (total >= 10000) {
    return 0.1;
  }
  if (total >= 5000) {
    return 0.05;
  }
  return 0;
}

export function bill(total: number, member: boolean): number {
  if (!member) {
    return total;
  }
  const discount = Math.floor(total * discountRate(total));
  return total - discount;
}
