// 問9 value を min 以上 max 以下に収める
// 引数: value、min、max（すべて number。min ≤ max）
// 出力: value を min 以上 max 以下に収めた値（number）。value が min より小さければ min、
// max より大きければ max、範囲内ならそのまま
// 例:
//   clamp(15, 0, 10) → 10
//   clamp(-5, 0, 10) → 0
//   clamp(5, 0, 10) → 5
// 条件: 引数にも戻り値にも型注釈を付ける。引数の型は (number, number, number)、戻り値の型は number になる。
//
// 復習 問4、01章Q02問16

export function clamp() {}
