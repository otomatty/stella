// 問19 赤・緑・青の値から色を作り、2つの色を混ぜる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. makeColor
//   引数: r（number）※ 赤の値
//   引数: g（number）※ 緑の値
//   引数: b（number）※ 青の値
//   戻り値: { r: number; g: number; b: number }
//     r → 引数の r
//     g → 引数の g
//     b → 引数の b
//   補足: 型に type で名前を付けてもよい
//   例: makeColor(0, 128, 255) → { r: 0, g: 128, b: 255 }
//
// 2. blend
//   引数: a（{ r: number; g: number; b: number }）※ 1つ目の色
//   引数: b（{ r: number; g: number; b: number }）※ 2つ目の色
//   戻り値: { r: number; g: number; b: number }
//     1つでも0〜255の整数でない → Error を投げる（メッセージは自由）
//     6つとも0〜255の整数 → makeColor で作った色
//   条件:
//     - 混ぜる前に両方の色の値を確かめる
//     - 赤・緑・青それぞれで2つの値の平均を整数に四捨五入する
//     - 元の2色を変えず、同じ色を2回渡しても新しい色を返す
//   例: blend({ r: 0, g: 10, b: 255 }, { r: 255, g: 20, b: 0 }) → { r: 128, g: 15, b: 128 }
//   例: blend({ r: 0, g: 0, b: 0 }, { r: 1, g: 0.5, b: 1 }) → Error を投げる
//   （図は Web の問題ページにあります）
//
// 復習 問11、問17、問18、01章Q04問14

export function makeColor() {}
