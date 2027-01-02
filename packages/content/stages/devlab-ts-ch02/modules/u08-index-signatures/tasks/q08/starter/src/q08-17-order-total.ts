// 問17 1件または複数の注文の合計金額を求める
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. orderTotal
//   引数: prices（{ [item: string]: number }）
//   引数: order（{ [item: string]: number }）※ 商品ごとの個数
//   戻り値: number
//     注文が空 → 0
//     価格表にない商品か、価格が undefined の商品がある → Error を投げる（メッセージは自由）
//     それ以外 → 商品ごとに単価と個数を掛けた金額の合計
//   条件:
//     - 商品と個数は Object.entries で取り出す
//     - 価格表に登録された単価だけを使う。0円も有効
//   補足: 表に登録されているかは Object.hasOwn で調べられる
//   例: orderTotal({ りんご: 150, みかん: 80 }, { りんご: 2, みかん: 3 }) → 540
//   例: orderTotal({ p: 0, q: 200 }, { p: 5, q: 1 }) → 200
//
// 2. combinedTotal
//   引数: prices（{ [item: string]: number }）
//   引数: orders（readonly { [item: string]: number }[]）※ 商品ごとの個数を記録した注文の配列
//   戻り値: number
//     注文の配列が空 → 0
//     価格表にない商品が1件でもある → Error を投げる（メッセージは自由）
//     それ以外 → すべての注文の合計金額
//   条件:
//     - 商品ごとに個数を足した新しい注文を作り、orderTotal で金額を求める
//     - 元の配列と各注文は変えない
//   例: combinedTotal({ a: 10, b: 5 }, [{ a: 2 }, { a: 1, b: 2 }]) → 40
//   例: combinedTotal({ a: 0 }, [{ a: 1 }, { b: 1 }]) → Error を投げる
//   （図は Web の問題ページにあります）
//
// 復習 問6、問14、問16、02章Q03問10、02章Q04問1

export function orderTotal() {}
