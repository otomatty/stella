// 問13 割合をパーセントで表す
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. percentOf
//   引数: part（number）※ 割合を求めたい量
//   引数: total（number）※ 全体の量。正の数
//   戻り値: number
//     part が total の何パーセントかを整数に四捨五入した値
//   条件: 100を超える結果もそのまま返す
//   補足: Math.round が使える
//   例: percentOf(1, 3) → 33
//   例: percentOf(1, 8) → 13
//
// 2. progress
//   引数: part（number）※ 進んだ量
//   引数: total（number）※ 全体の量
//   戻り値: string
//     どちらかが有限でないか、total が0以下 → "不明"
//     それ以外 → 割合の数値に半角の % を付けた "67%" の形
//   条件:
//     - part を0以上 total 以下に収める
//     - 範囲に収めた値と total を percentOf に渡して割合を求める
//   例: progress(2, 3) → "67%"
//   例: progress(1, 0) → "不明"
//
// 復習 問1、問9、問12、01章Q03問14

export function percentOf() {}
