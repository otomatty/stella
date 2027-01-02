// 問15 読み取りと書き込みの設定を数で表す
// 関数を2つ書く。どちらも function で宣言し、export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. bitOf
//   引数: flag（boolean）
//   戻り値: 0 | 1
//     flag が true → 1
//     flag が false → 0
//   条件: 戻り値の型はリテラル型を | でつなぐ。number とは書かない
//   例: bitOf(true) → 1
//   例: bitOf(false) → 0
//
// 2. flags
//   引数: read（boolean）※ 読み取りが有効なら true
//   引数: write（boolean）※ 書き込みが有効なら true
//   戻り値: 0 | 1 | 2 | 3
//     読み取りは有効なら1、書き込みは有効なら2を足した合計
//     両方とも無効なら0
//   条件: bitOf を使う
//   補足: 型アサーションは不要
//   例: flags(true, false) → 1
//   例: flags(false, false) → 0
//   （図は Web の問題ページにあります）
//
// 復習 問2、問3、問10、01章Q06問10

export function bitOf() {}
