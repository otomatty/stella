// 問14 単位の違う長さをミリメートルにそろえて合計する
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Unit
//   "mm"、"cm"、"m" のどれか
//   条件: type と | でリテラル型のユニオンを定義する
//
// 2. toMillimeters
//   引数: value（number）※ 長さ
//   引数: unit（Unit）※ 元の単位
//   戻り値: number
//     unit が "mm" → value
//     unit が "cm" → value の10倍
//     unit が "m" → value の1000倍
//   例: toMillimeters(1.5, "m") → 1500
//
// 3. totalMm
//   引数: lengths（readonly { value: number; unit: Unit }[]）
//   戻り値: number
//     ミリメートルにそろえた長さの合計を整数に四捨五入した値。空の配列なら 0
//   条件: 各要素を toMillimeters で変換し、すべて足してから丸める
//   例: totalMm([{ value: 0.4, unit: "mm" }, { value: 0.4, unit: "mm" }]) → 1
//   （図は Web の問題ページにあります）
//
// 復習 問8、問12、問13、02章Q01問14、03章Q01問16

// ここから下に書く
