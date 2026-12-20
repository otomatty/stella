// 問16 価格表から item の価格を返す。なければ Error を投げる
//     例: priceOf({ りんご: 150 }, "りんご") → 150
// 引数と戻り値には型注釈を付けます。
// キーが自由なオブジェクトの型は { [key: string]: number } の形で書きます。
// キーから取り出した値が undefined かどうかを確かめます。
// 登録の有無は表そのものにキーがあるかで判断します。Object.hasOwn(表, キー) で調べられます。
//
// 追加する関数も同じファイルから export します。
// quote(prices: { [item: string]: number }, lines: readonly { item: string; count?: number }[]): number
// priceOf で各行の単価を検索し、個数（省略時は1）を掛けて合計します。1件でも未登録なら Error、空なら0です。
// 例 quote({tea:120,water:0},[{item:"tea",count:2},{item:"water"},{item:"tea"}]) → 360
//
// 復習 問1、問2、問5、02章Q01問9、02章Q02問6

export function priceOf() {}
