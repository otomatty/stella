// 問13 月から暦年と4月始まりの年度の四半期を求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. quarterOf
//   引数: month（number）※ 月の番号
//   戻り値: 1 | 2 | 3 | 4
//     1、2、3 → 1
//     4、5、6 → 2
//     7、8、9 → 3
//     10、11、12 → 4
//     それ以外 → Error を投げる（メッセージは自由）
//   条件:
//     - function で宣言する
//     - 引数を switch で2つ以上の case に分ける
//     - 同じ処理になる case は続けて並べる
//     - どの case にも当てはまらない値は default で扱う
//   例: quarterOf(5) → 2
//   例: quarterOf(0) → Error を投げる
//
// 2. fiscalQuarter
//   引数: month（number）※ 月の番号
//   戻り値: 1 | 2 | 3 | 4
//     4、5、6 → 1
//     7、8、9 → 2
//     10、11、12 → 3
//     1、2、3 → 4
//     それ以外 → Error を投げる（メッセージは自由）
//   条件: 4月を年度の最初の月として換算し、quarterOf を使う
//   例: fiscalQuarter(4) → 1
//   例: fiscalQuarter(13) → Error を投げる
//
// 復習 問2、問7、問12、04章Q01問5

export function quarterOf() {}
