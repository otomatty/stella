// 問16 価格表から単価を調べ、注文の合計を求める
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. priceOf
//   引数: prices（{ [item: string]: number }）
//   引数: item（string）
//   戻り値: number
//     item が表にあり、価格が undefined でない → その価格（0も含む）
//     それ以外 → Error を投げる（メッセージは自由）
//   補足: 表に登録されているかは Object.hasOwn で調べられる
//   例: priceOf({ りんご: 150 }, "りんご") → 150
//   例: priceOf({}, "constructor") → Error を投げる
//
// 2. quote
//   引数: prices（{ [item: string]: number }）
//   引数: lines（readonly { item: string; count?: number }[]）※ 商品と個数を並べた注文
//   戻り値: number
//     注文が空 → 0
//     未登録の商品がある → Error を投げる（メッセージは自由）
//     それ以外 → 各行の単価と個数を掛けた金額の合計
//   条件:
//     - 単価は priceOf で調べる
//     - count が undefined なら1、0なら0として計算する
//   例:
//     prices: { tea: 120, water: 0 }
//     lines: [{ item: "tea", count: 2 }, { item: "water" }, { item: "tea" }]
//     結果: 360
//   例: quote({ a: 5 }, [{ item: "a", count: 0 }]) → 0
//
// 復習 問1、問2、問5、02章Q01問9、02章Q02問6

export function priceOf() {}
