// 問20 中央の値を求め、成績の平均と評価をオブジェクトにまとめる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. middleOf
//   引数: range（{ start: number; end: number }）※ 区間の両端
//   戻り値: number
//     start と end の平均。小数もそのまま返す
//   補足: 型に type で名前を付けてもよい
//   例: middleOf({ start: 2, end: 8 }) → 5
//   例: middleOf({ start: 0, end: 1 }) → 0.5
//
// 2. studentReport
//   引数: name（string）
//   引数: math（number）※ 数学の点数。0〜100の整数
//   引数: english（number）※ 英語の点数。0〜100の整数
//   引数: science（number）※ 理科の点数。0〜100の整数
//   戻り値: { name: string; average: number; label: string }
//     name → 前後の空白を除いた名前
//     average → 3教科の平均点を整数に四捨五入した値
//     label → 名前、平均点、評価をつないだ "空：80点（A）" の形
//   条件:
//     - 前後の空白を除くと名前が空なら Error を投げる（メッセージは自由）
//     - 3教科の点数を math・english・science のあるオブジェクトにまとめる
//     - 丸めた平均点で評価する。80点以上は "A"、60点以上80点未満は "B"、60点未満は "C"
//     - 結果は新しいオブジェクトで返す
//   例: studentReport(" 空 ", 80, 79, 80) → { name: "空", average: 80, label: "空：80点（A）" }
//   例: studentReport("山", 60, 59, 60) → { name: "山", average: 60, label: "山：60点（B）" }
//   （図は Web の問題ページにあります）
//
// 復習 問12、問13、問16、01章Q04問1、01章Q05問9、01章Q06問18、01章Q07問6

export function middleOf() {}
