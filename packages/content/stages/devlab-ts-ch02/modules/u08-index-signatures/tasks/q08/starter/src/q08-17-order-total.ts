// 問17 価格表 prices と注文 order（商品ごとの個数）から合計金額を返す。価格表にない商品があれば Error を投げる
//     例: orderTotal({ りんご: 150, みかん: 80 }, { りんご: 2, みかん: 3 }) → 540
// 引数と戻り値には型注釈を付けます。
// キーが自由なオブジェクトの型は { [key: string]: number } の形で書きます。
// キーから取り出した値が undefined かどうかを確かめます。
// キーと値を順に見るには Object.entries を使います。
// 登録の有無は表そのものにキーがあるかで判断します。Object.hasOwn(表, キー) で調べられます。
//
// 追加する関数も同じファイルから export します。
// combinedTotal(prices: { [item: string]: number }, orders: readonly { [item: string]: number }[]): number
// 複数の注文を商品ごとに合算した新しい注文を作り、orderTotal で金額を求めます。
// どこかの注文に未登録の商品があれば Error です。
// 例　combinedTotal({a:10,b:5},[Object.freeze({a:2}),{a:1,b:2}]) → 40
//
// 復習　問6、問14、問16、02章Q03問10、02章Q04問1

export function orderTotal() {}
