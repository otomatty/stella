// 問20 気温を摂氏にそろえ、最高気温と基準に達した測定を調べる
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Reading
//   unit が "C" → value（number、摂氏）
//   unit が "F" → value（number、華氏）
//   条件: type と | で、unit で見分けられるユニオン型を書く
//
// 2. toCelsius
//   引数: reading（Reading）
//   戻り値: number
//     unit が "C" → value を小数第1位までに四捨五入した値
//     unit が "F" → 摂氏に変換して小数第1位までに四捨五入した値
//   補足: 華氏から摂氏への変換は (value - 32) × 5 ÷ 9
//   例: toCelsius({ unit: "C", value: 24.56 }) → 24.6
//   例: toCelsius({ unit: "F", value: 0 }) → -17.8
//
// 3. temperatureAlerts
//   引数: history（readonly (Reading | null)[]）※ null は測定値なし
//   引数: threshold（number）※ 警告を出す摂氏の下限
//   戻り値: { count: number; max: number | null; alerts: number[] }
//     count → null を除いた測定件数
//     max → 最高気温（負の値も含む）。測定がなければ null
//     alerts → threshold 以上の測定の元の位置（0から数え、入力順）
//   条件: 比較には toCelsius で丸めた気温を使う
//   例:
//     history: [
//       null,
//       { unit: "F", value: 100 },
//       { unit: "C", value: 37.76 },
//       { unit: "C", value: 37.7 },
//     ]
//     threshold: 37.8
//     結果: { count: 3, max: 37.8, alerts: [1, 2] }
//   例: temperatureAlerts([], 0) → { count: 0, max: null, alerts: [] }
//   （図は Web の問題ページにあります）
//
// 復習 問7、問11、問15、01章Q04問20、03章Q01問20、03章Q02問14、03章Q03問13

// ここから下に書く
