// 問12 構造の異なる項目から有料分を集計する
// 関数を2つ書く。どちらも export する。
// Product 型と Service 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. totalPrice
//   引数: items（readonly { price: number }[]）
//   戻り値: number
//     すべての price の合計。空の配列なら0
//   条件:
//     - price があれば、Product と Service が混ざった配列も受け取る
//     - 元の配列を変えない
//   例: totalPrice([{ price: 150 }, { price: 3000 }]) → 3150
//   例: totalPrice([]) → 0
//
// 2. paidSummary
//   引数: items（readonly { price: number }[]）
//   戻り値: [number, number]
//     price が0より大きい項目の [件数, 税抜合計]。対象がなければ [0, 0]
//   条件:
//     - 合計は totalPrice で求める
//     - 各要素に price があれば、ほかの項目は要素ごとに違ってもよい
//     - 元の配列を変えない
//   例: paidSummary([{ price: 0 }, { price: 19 }, { price: 12 }]) → [2, 31]
//   例: paidSummary([]) → [0, 0]
//   （図は Web の問題ページにあります）
//
// 復習 問4、問7、問8、02章Q04問1、02章Q05問6、02章Q06問1

export type Product = { name: string; price: number; stock: number };

export type Service = { name: string; price: number; hours: number };

export function totalPrice() {}
