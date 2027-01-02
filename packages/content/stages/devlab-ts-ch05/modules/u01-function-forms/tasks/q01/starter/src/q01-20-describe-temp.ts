// 問20 気温を「夏日」か「普通」に分ける
// 関数を3つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. describeTemp
//   引数: celsius（number）※ 気温（℃）
//   戻り値: "夏日" | "普通"
//     25以上 → "夏日"
//     25未満 → "普通"
//   条件: アロー関数で書き、{ } と return を使う
//   例: describeTemp(30) → "夏日"
//
// 2. fromFahrenheit
//   引数: f（number）※ 華氏の温度
//   戻り値: number
//     (f − 32) × 5 ÷ 9 を小数第1位までに四捨五入した摂氏の温度
//   条件: 関数宣言で書く
//   例: fromFahrenheit(100) → 37.8
//
// 3. weather
//   引数: reading（{ unit: "C" | "F"; value: number }）
//   戻り値: string
//     摂氏の温度と describeTemp の結果をつないだ "25.0℃（夏日）" の形
//   条件:
//     - 関数式で書く
//     - unit が "F" なら fromFahrenheit で摂氏に直し、"C" なら value をそのまま使う
//     - 温度は小数第1位まで表示する
//   例: weather({ unit: "F", value: 77 }) → "25.0℃（夏日）"
//
// 復習 問11、問12、問19、01章Q04問20、03章Q04問20、04章Q01問6

export const describeTemp = () => {};
