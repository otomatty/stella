// 問題
// JavaScript の数値で小数を計算すると、誤差が出ることがあります。
// 例: 0.1 + 0.2 は 0.30000000000000004 になる
//
// ドル建ての金額（小数第2位まで）を、誤差なく計算する2つの関数を書いてください。
// 引数と戻り値には型注釈を付けること。
//
// 1. addPrices(a, b)
//    例: addPrices(0.1, 0.2) → 0.3
// 2. multiplyPrice(price, quantity)
//    例: multiplyPrice(0.1, 3) → 0.3
//
// ヒント: いったん整数（セント単位。1ドル = 100セント）に直してから計算する
//
// 説明すること（答えは、この下に // のコメントで書く）
// - なぜ 0.1 + 0.2 は 0.3 にならないのか

// 0.1 や 0.2 は2進数では割り切れず、近い値で表されるため、足すと誤差が表に出る
export function addPrices(a: number, b: number): number {
  return (Math.round(a * 100) + Math.round(b * 100)) / 100;
}

export function multiplyPrice(price: number, quantity: number): number {
  return (Math.round(price * 100) * quantity) / 100;
}

export function invoice(item: string, price: number, quantity: number, shipping: number): string {
  const name = item.trim();
  if (name === "" || quantity <= 0 || !Number.isInteger(quantity)) {
    throw new Error("品名か個数が不正です");
  }
  const total = addPrices(multiplyPrice(price, quantity), shipping);
  return `${name} $${total.toFixed(2)}`;
}
