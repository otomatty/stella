// 問5 interface Priced（price: number）と、関数 totalPrice(items: readonly Priced[]) を書く
//     例: totalPrice([{ price: 100 }, { price: 50 }]) → 150
// 型は interface で宣言してください。
// 引数と戻り値には型注釈を付けてください。
export interface Priced {
  price: number;
}

export function totalPrice(items: readonly Priced[]): number {
  let total = 0;
  for (const item of items) {
    total += item.price;
  }
  return total;
}
