// 問18 色を表示し、値が範囲外かどうかを調べる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. colorText
//   引数: color（{ r: number; g: number; b: number }）※ 赤、緑、青の値
//   戻り値: string
//     r、g、b の順に並べた "rgb(255, 0, 0)" の形
//   条件: カンマの後ろに半角スペースを1つずつ入れる
//   補足: 型に type で名前を付けてもよい
//   例: colorText({ r: 255, g: 0, b: 0 }) → "rgb(255, 0, 0)"
//
// 2. safeColor
//   引数: color（{ r: number; g: number; b: number }）※ 赤、緑、青の値
//   戻り値: string
//     3つとも0〜255の整数 → colorText で作った文字列
//     それ以外 → "範囲外"（小数も含む）
//   例: safeColor({ r: 0, g: 10, b: 255 }) → "rgb(0, 10, 255)"
//   例: safeColor({ r: 0, g: 0, b: 3.5 }) → "範囲外"
//
// 復習 問4、問14、問16、01章Q06問18、01章Q08問16

export function colorText() {}
