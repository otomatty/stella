// 問18 いちばん安いものの name を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Product 型と Service 型は定義済み。
//
// cheapestName
//   引数: items（readonly { name: string; price: number }[]）
//   戻り値: string
//     空の配列 → Error を投げる（メッセージは自由）
//     それ以外 → いちばん安いものの name（0円のものも含む）
//   条件:
//     - いちばん安い価格が同じものが複数あれば、最初に出たものを選ぶ
//     - Product と Service が混ざった配列も受け取る
//     - 元の配列を変えない
//   例: cheapestName([{ name: "相談", price: 3000 }, { name: "りんご", price: 150 }]) → "りんご"
//   例: cheapestName([]) → Error を投げる
//   （図は Web の問題ページにあります）
//
// 復習 問9、問12、問17、02章Q04問13、02章Q06問14

export type Product = { name: string; price: number; stock: number };

export type Service = { name: string; price: number; hours: number };

export function cheapestName() {}
