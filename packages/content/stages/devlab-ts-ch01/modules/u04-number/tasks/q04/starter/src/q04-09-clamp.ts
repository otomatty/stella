// 問9 value を min 以上 max 以下に収める
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// clamp
//   引数: value（number）※ 範囲に収めたい数
//   引数: min（number）※ 範囲の下限
//   引数: max（number）※ 範囲の上限。min 以上
//   戻り値: number
//     value が min より小さい → min
//     value が max より大きい → max
//     value が min 以上 max 以下 → value をそのまま返す
//   例: clamp(5, 0, 10) → 5
//   例: clamp(-5, 0, 10) → 0
//   例: clamp(15, 0, 10) → 10
//   （図は Web の問題ページにあります）
//
// 復習 問4、01章Q02問16

export function clamp() {}
