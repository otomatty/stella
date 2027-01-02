// 問12 指定ページに入る項目を取り出す
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. pageRange
//   引数: { page, perPage }（{ page?: number; perPage?: number }）※ page は省略すると 1、perPage は省略すると 10
//   戻り値: { offset: number; limit: number }
//     offset → (page − 1) × perPage
//     limit → perPage
//   条件: 引数の位置で分割代入し、省略時の値もそこに書く
//   例: pageRange({ page: 3 }) → { offset: 20, limit: 10 }
//
// 2. pageItems
//   引数: { items, page, perPage }（{ items: readonly string[]; page?: number; perPage?: number }）※ page は省略すると 1、perPage は省略すると 10
//   戻り値: string[]
//     page か perPage が正の整数でない → Error を投げる（メッセージは自由）
//     それ以外 → offset の位置から最大 limit 件を取り出した配列
//   条件:
//     - 引数の位置で分割代入し、省略時の値もそこに書く
//     - offset と limit は pageRange で求める
//     - 入力は変えない
//   例: pageItems({ items: ["a", "b", "c"], page: 2, perPage: 2 }) → ["c"]
//
// 復習 問5、問10、問11、02章Q04問4、05章Q04問3

export function pageRange() {}
