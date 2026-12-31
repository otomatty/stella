// 問20 測定できた気温の件数・平均・範囲を求める
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Temperature
//   数値、または "不明"
//
// 2. tempText
//   引数: temp（Temperature）
//   戻り値: string
//     temp が数値 → "25℃" の形
//     temp が "不明" → そのまま
//   条件: "不明" と === で比べて場合を分ける
//   例: tempText(25) → "25℃"
//
// 3. temperatureRange
//   引数: values（readonly Temperature[]）※ 数値は有限
//   戻り値: { count: number; mean: string; range: [number, number] | "不明" }
//     count → 数値の件数（0℃ も1件）
//     mean → 平均を小数第1位まで四捨五入し、tempText で表示
//     range → [最低値, 最高値]（数値が1件なら両方とも同じ値）
//   条件: 数値が1件もなければ mean と range はどちらも "不明"
//   例: temperatureRange([-1, 0, "不明", 5]) → { count: 3, mean: "1.3℃", range: [-1, 5] }
//   （図は Web の問題ページにあります）
//
// 復習 問16、問17、問19、01章Q04問1、02章Q04問14、02章Q06問13

// ここから下に書く
