// 問10 等間隔の数とページ番号の一覧を作る
// 関数を2つ、function で書く。どちらも export し、必須の引数と戻り値に型注釈を付ける。
//
// 1. rangeOf
//   引数: end（number）※ 終わりの境界。整数
//   引数: start（number）※ 最初の数。整数。省略すると 0
//   引数: step（number）※ 増やす幅。省略すると 1
//   戻り値: number[]
//     step が正の整数でない → Error を投げる（メッセージは自由）
//     それ以外 → start から step ずつ増やし、end 未満の数を並べた配列
//   条件:
//     - 省略時の値は start = 0 のように引数に書き、型注釈は付けない
//     - step は繰り返しを始める前に確かめる
//   例: rangeOf(3) → [0, 1, 2]
//   例: rangeOf(10, 2, 3) → [2, 5, 8]
//
// 2. pages
//   引数: total（number）※ 全件数。0以上
//   引数: perPage（number）※ 1ページの件数。正の整数。省略すると 10
//   引数: start（number）※ 開始ページ。正の整数。省略すると 1
//   戻り値: number[]
//     start から最後までのページ番号。start が最後を超えたら []
//   条件:
//     - total を perPage で割り、切り上げて全ページ数を求める
//     - rangeOf でページ番号を作る
//     - 省略時の値は引数に書く
//   例: pages(21) → [1, 2, 3]
//   例: pages(21, undefined, 2) → [2, 3]
//
// 復習 問3、問8、02章Q04問17、05章Q03問5

export function rangeOf() {}
