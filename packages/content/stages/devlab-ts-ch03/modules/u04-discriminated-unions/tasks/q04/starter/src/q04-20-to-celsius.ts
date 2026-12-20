// 問20 型 Reading（{ unit: "C"; value } か { unit: "F"; value }）を定義して export し、
// toCelsius(reading: Reading) を書く。摂氏にして小数第1位までに四捨五入（F は (value - 32) × 5 ÷ 9）
//     例: toCelsius({ unit: "F", value: 212 }) → 100
// 引数と戻り値に型注釈を付ける。
// type と | を使い、判別可能なユニオン型を定義する。
//
// 追加する関数も同じファイルから export します。
// temperatureAlerts(history: readonly (Reading | null)[], threshold: number): { count: number;
//   max: number | null; alerts: number[] }
// 欠測 null を除き、toCelsius で摂氏に丸めた値を使います。測定件数、最高気温（欠測のみなら null）、
// しきい値以上だった元の位置（0始まり）を返します。
// 例 temperatureAlerts([null,{unit:"F",value:100},{unit:"C",value:37.76},{unit:"C",value:37.7}],37.8) →
//   {count:3,max:37.8,alerts:[1,2]}
//
// 復習 問7、問11、問15、01章Q04問20、03章Q01問20、03章Q02問14、03章Q03問13
// ここに型 Reading と関数 toCelsius を書く
