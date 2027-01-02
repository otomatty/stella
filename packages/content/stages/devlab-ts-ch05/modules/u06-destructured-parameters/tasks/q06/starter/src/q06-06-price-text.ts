// 問6 金額に通貨の単位を付ける
// 次の関数を function で書く。引数と戻り値に型注釈を付ける。
//
// priceText
//   引数: { price, currency }（{ price: number; currency?: string }）※ currency は省略すると "円"
//   戻り値: string
//     price を3桁ごとにカンマで区切り、末尾に currency を付けた "1,200円" の形
//   条件:
//     - 引数の位置で分割代入し、省略時の値もそこに書く
//     - currency が空文字なら単位を付けない
//   例: priceText({ price: 1200 }) → "1,200円"
//   例: priceText({ price: 0, currency: "" }) → "0"
//
// 復習 問4、問5、05章Q03問8

export function priceText() {}
