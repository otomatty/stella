// 問20 華氏を摂氏に変換し、基準値と比較して表示する
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. fahrenheitToCelsius
//   引数: fahrenheit（number）※ 華氏の温度
//   戻り値: number
//     摂氏に直した温度を小数第1位までに四捨五入した値
//   補足: 摂氏 = (華氏 - 32) × 5 ÷ 9。Math.round が使える
//   例: fahrenheitToCelsius(98.6) → 37
//   例: fahrenheitToCelsius(0) → -17.8
//
// 2. temperatureNotice
//   引数: f（number）※ 華氏の温度
//   引数: limit（number）※ 摂氏で表した注意の基準
//   戻り値: string
//     どちらかが有限でない → "測定不可"
//     丸めた摂氏の温度が limit 以上 → "37.8℃（注意）" の形
//     丸めた摂氏の温度が limit 未満 → "0.0℃（通常）" の形
//   条件:
//     - 摂氏への変換には fahrenheitToCelsius を使う
//     - 摂氏の温度は整数でも常に小数第1位まで表示する
//   例: temperatureNotice(100, 37.8) → "37.8℃（注意）"
//   例: temperatureNotice(32, 1) → "0.0℃（通常）"
//   例: temperatureNotice(Infinity, 1) → "測定不可"
//
// 復習 問10、問12、問19、01章Q02問7、01章Q03問9

export function fahrenheitToCelsius() {}
