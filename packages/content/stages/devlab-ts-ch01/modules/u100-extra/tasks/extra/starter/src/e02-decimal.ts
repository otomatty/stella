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
// 追加する関数も同じファイルから export します。
// invoice(item: string, price: number, quantity: number, shipping: number): string
// 品名の前後の空白を除き、商品代金と送料を上の2関数で求めて小数第2位まで表示します。
// 単価・送料は0以上で小数第2位まで。品名が空か、個数が正の整数でなければ Error です。
// 例 invoice(" 茶 ",0.1,3,0.2) → "茶 $0.50"
//
// 復習 01章Q01問15、01章Q04問10、01章Q05問9、01章Q06問12、01章Q08問17

export function addPrices() {}

export function multiplyPrice() {}
