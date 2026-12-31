// 問13 型 Vehicleを定義して export し、capacity を書く
//
// 型を1つと関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `Vehicle`
//
// 車と自転車を表す型を定義します。
//
// | 乗り物 | `type` | ほかのプロパティ |
// | --- | --- | --- |
// | 車 | `"car"` | 定員 `seats: number` |
// | 自転車 | `"bike"` | なし |
//
// **条件**
//
// - `type` と `|` を使い、判別可能なユニオン型を定義する
//
// ## 2. `capacity`
//
// 乗り物1台に何人乗れるかを返します。
//
// ```ts
// capacity(vehicle: Vehicle): number
// ```
//
// | `type` | 返す値 |
// | --- | --- |
// | `"car"` | `seats` |
// | `"bike"` | `1` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// capacity({ type: "bike" })
// → 1
// ```
//
// ## 3. `seatsLeft`
//
// すべての乗り物に人を乗せたとき、残る席の数を返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// seatsLeft(vehicles: readonly Vehicle[], passengers: number): number | "不足"
// ```
//
// | 定員の合計 | 返す値 |
// | --- | --- |
// | `passengers` 以上 | 定員の合計から `passengers` を引いた数 |
// | `passengers` より少ない | `"不足"` |
//
// - 各乗り物の定員を `capacity` で求めて合計します。
//
// **例**
//
// ```ts
// seatsLeft([{ type: "bike" }, { type: "car", seats: 4 }], 5)
// → 0
// ```
//
// 復習 問5、問7、問11、02章Q04問1、03章Q01問14

// ここに型 Vehicle と関数 capacity を書く
