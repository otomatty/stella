// 問10 数値を指定された範囲に収める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. clampValue
//   引数: value（number）
//   引数: min（number）※ 下限
//   引数: max（number）※ 上限。min 以上
//   戻り値: number
//     value が min 未満 → min
//     value が max を超える → max
//     それ以外 → value をそのまま
//   例: clampValue(15, 0, 10) → 10
//   例: clampValue(-1, 0, 10) → 0
//
// 2. clampInPlace
//   引数: values（number[]）
//   引数: min（number）※ 下限
//   引数: max（number）※ 上限。min 以上
//   戻り値: void
//     values の配列そのものを、範囲に収めた値で書き換える
//   条件:
//     - 戻り値の型を void と明記する
//     - 各要素を clampValue に渡す。min と max が同じ場合も処理する
//   例:
//     const values = [-2, 3, 9];
//     clampInPlace(values, 0, 5);
//     values → [0, 3, 5]
//     clampInPlace(values, 2, 2);
//     values → [2, 2, 2]
//
// 復習 問2、問5、01章Q04問9、05章Q01問12

export function clampValue() {}
