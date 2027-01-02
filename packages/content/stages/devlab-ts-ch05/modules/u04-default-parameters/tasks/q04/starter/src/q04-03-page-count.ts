// 問3 全件数から必要なページ数を求める
// 次の関数を function で書く。必須の引数と戻り値に型注釈を付ける。
//
// pageCount
//   引数: total（number）※ 全件数。0以上の整数
//   引数: perPage（number）※ 1ページの件数。省略すると 10
//   戻り値: number
//     perPage が正の整数でない → Error を投げる（メッセージは自由）
//     それ以外 → total を perPage で割って切り上げた数。全件数が 0 なら 0
//   条件: 省略時の値は perPage = 10 のように引数に書き、型注釈は付けない
//   例: pageCount(25) → 3
//   例: pageCount(4, 0) → Error を投げる
//
// 復習 問1、問2、05章Q02問13

export function pageCount() {}
