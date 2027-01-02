// 問題
// 温度の単位を変換する関数を4つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. celsiusToFahrenheit
//   引数: celsius（number）※ 摂氏の温度
//   戻り値: number
//     celsius × 9 ÷ 5 + 32 を小数第2位までに四捨五入した華氏の温度
//   条件: 関数宣言で書く
//   例: celsiusToFahrenheit(36.6) → 97.88
//
// 2. fahrenheitToCelsius
//   引数: fahrenheit（number）※ 華氏の温度
//   戻り値: number
//     (fahrenheit − 32) × 5 ÷ 9 を小数第2位までに四捨五入した摂氏の温度
//   条件: 関数式を const に代入する
//   例: fahrenheitToCelsius(98.6) → 37
//
// 3. kelvinToCelsius
//   引数: kelvin（number）※ ケルビンの温度
//   戻り値: number
//     kelvin − 273.15 を小数第2位までに四捨五入した摂氏の温度
//   条件: アロー関数を const に代入する
//   例: kelvinToCelsius(300) → 26.85
//
// 4. convert
//   引数: value（number）※ 変換する温度
//   引数: from（"C" | "F" | "K"）※ 元の単位。順に摂氏、華氏、ケルビン
//   引数: to（"C" | "F" | "K"）※ 変換先の単位
//   戻り値: number
//     to の単位に直し、小数第2位までに四捨五入した温度
//   条件:
//     - アロー関数を const に代入する
//     - 華氏は fahrenheitToCelsius、ケルビンは kelvinToCelsius で摂氏に直す
//     - 華氏やケルビンからの変換では、摂氏で丸めてから次の単位に直す
//     - 摂氏から華氏へは celsiusToFahrenheit を使う
//     - 摂氏からケルビンへは 273.15 を足す
//     - from と to が同じでも、華氏とケルビンは摂氏を経由する。摂氏どうしは小数第2位までに丸める
//   例: convert(100, "F", "K") → 310.93
//   例: convert(2.346, "C", "C") → 2.35
//
// 復習 問11、問19、問20、01章Q04問20、03章Q04問20

export function celsiusToFahrenheit() {}

export const fahrenheitToCelsius = function () {};

export const kelvinToCelsius = () => {};

export const convert = () => {};
