// 問1 右に90度回ったあとの向きを返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Direction 型は定義済み。
//
// turnRight
//   引数: direction（Direction）
//   戻り値: Direction
//     direction が "up" → "right"
//     direction が "right" → "down"
//     direction が "down" → "left"
//     direction が "left" → "up"
//   例: turnRight("left") → "up"
//   （図は Web の問題ページにあります）

export type Direction = "up" | "down" | "left" | "right";

export function turnRight() {}
