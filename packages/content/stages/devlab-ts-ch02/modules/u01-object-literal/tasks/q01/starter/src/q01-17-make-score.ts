// 問17 3教科の点数をまとめ、範囲を外れた点数は補正する
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. makeScore
//   引数: math（number）※ 数学の点数
//   引数: english（number）※ 英語の点数
//   引数: science（number）※ 理科の点数
//   戻り値: { math: number; english: number; science: number }
//     math → 引数の math
//     english → 引数の english
//     science → 引数の science
//   補足: 型に type で名前を付けてもよい
//   例: makeScore(80, 70, 90) → { math: 80, english: 70, science: 90 }
//
// 2. correctScore
//   引数: math（number）※ 数学の点数
//   引数: english（number）※ 英語の点数
//   引数: science（number）※ 理科の点数
//   戻り値: { math: number; english: number; science: number }
//     3教科の点数を整えて makeScore で作った成績
//   条件:
//     - 各教科で0点未満は0点、100点を超えたら100点にする
//     - 0〜100点の範囲に収めてから整数に四捨五入する
//   例: correctScore(-1, 90.5, 120) → { math: 0, english: 91, science: 100 }
//   例: correctScore(102, -1, 30.4) → { math: 100, english: 0, science: 30 }
//   （図は Web の問題ページにあります）
//
// 復習 問5、問13、問16、01章Q04問9、01章Q08問12

export function makeScore() {}
