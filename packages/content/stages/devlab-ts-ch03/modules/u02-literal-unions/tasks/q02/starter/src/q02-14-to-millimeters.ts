// 問14 型 Unitを定義して export し、toMillimeters を書く
//
// 型を1つ、関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `Unit`
//
// 長さの単位を表す型です。値は `"mm"`、`"cm"`、`"m"` のいずれかです。
//
// **条件**
//
// - `type` と `|` を使い、リテラル型のユニオンを定義する
//
// ## 2. `toMillimeters`
//
// 長さの数値と単位を受け取り、mm に直した数値を返します。
//
// ```ts
// toMillimeters(value: number, unit: Unit): number
// ```
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// toMillimeters(1.5, "m")
// → 1500
// ```
//
// ## 3. `totalMm`
//
// 単位の違う長さを足して、mm で合計を返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// totalMm(lengths: readonly { value: number; unit: Unit }[]): number
// ```
//
// 1. それぞれの長さを `toMillimeters` で mm にそろえます。
// 2. そろえた値を足します。
// 3. 最後に、合計を整数に四捨五入します。
//
// **例**
//
// ```ts
// totalMm([
//   { value: 0.5, unit: "m" },
//   { value: 1.25, unit: "cm" },
//   { value: 4, unit: "mm" },
// ])
// → 517
// ```
//
// この例では、`500 mm`、`12.5 mm`、`4 mm` を足すと `516.5 mm` です。
//
// 復習 問8、問12、問13、02章Q01問14、03章Q01問16

// ここに型 Unit と関数 toMillimeters を書く
