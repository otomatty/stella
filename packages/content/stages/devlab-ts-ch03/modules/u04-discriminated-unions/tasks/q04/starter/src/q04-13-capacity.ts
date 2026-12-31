// 問13 乗り物の定員を調べ、残りの席数を求める
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Vehicle
//   type が "car" → seats（number）
//   type が "bike" → ほかのプロパティなし
//   条件: type と | で、type プロパティで見分けられるユニオン型を書く
//
// 2. capacity
//   引数: vehicle（Vehicle）
//   戻り値: number
//     type が "car" → seats
//     type が "bike" → 1
//   例: capacity({ type: "bike" }) → 1
//
// 3. seatsLeft
//   引数: vehicles（readonly Vehicle[]）
//   引数: passengers（number）※ 乗る人数
//   戻り値: number | "不足"
//     定員の合計が人数以上 → 定員の合計から人数を引いた数
//     定員の合計が人数未満 → "不足"
//   条件: 各乗り物の定員は capacity で求める
//   例: seatsLeft([{ type: "bike" }, { type: "car", seats: 4 }], 5) → 0
//   （図は Web の問題ページにあります）
//
// 復習 問5、問7、問11、02章Q04問1、03章Q01問14

// ここから下に書く
