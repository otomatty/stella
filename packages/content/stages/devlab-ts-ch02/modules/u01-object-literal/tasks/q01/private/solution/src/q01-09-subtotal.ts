// 問9 注文 { price, quantity } の小計（価格 × 個数）を返す
//     例: subtotal({ price: 150, quantity: 3 }) → 450
// 引数と戻り値には型注釈を付けます。
// オブジェクトの型は { name: string; age: number } のように書きます。型に type で名前を付けてもかまいません。
export function subtotal(line: { price: number; quantity: number }): number {
  return line.price * line.quantity;
}

export function totalText(line: { price: number; quantity: number }): string {
  const price = subtotal(line);
  const total = price + Math.floor(price / 10);
  return `${total.toLocaleString("ja-JP")}円`;
}
