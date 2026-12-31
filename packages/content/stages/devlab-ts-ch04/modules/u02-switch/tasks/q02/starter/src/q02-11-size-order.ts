// 問11 サイズに順番を付け、変更前後の大小を比べる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. sizeOrder
//   引数: size（"S" | "M" | "L" | "XL"）
//   戻り値: number
//     "S" → 1
//     "M" → 2
//     "L" → 3
//     "XL" → 4
//   条件:
//     - function で宣言する
//     - 引数を switch で2つ以上の case に分ける
//   例: sizeOrder("L") → 3
//
// 2. sizeChange
//   引数: before（"S" | "M" | "L" | "XL"）※ 変更前
//   引数: after（"S" | "M" | "L" | "XL"）※ 変更後
//   戻り値: "拡大" | "縮小" | "同じ"
//     変更後が大きい → "拡大"
//     変更後が小さい → "縮小"
//     大きさが同じ → "同じ"
//   条件: sizeOrder の結果で大きさを比べる
//   例: sizeChange("M", "XL") → "拡大"
//   例: sizeChange("M", "M") → "同じ"
//
// 復習 問5、問8、問9、04章Q01問11

export function sizeOrder() {}
