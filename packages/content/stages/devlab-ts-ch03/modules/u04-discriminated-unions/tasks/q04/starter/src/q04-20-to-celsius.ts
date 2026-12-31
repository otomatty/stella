// 問20 単位の違う気温と欠測を扱い、しきい値以上の位置を返す
//
// 型を1つと関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `Reading`
//
// 摂氏と華氏の測定値を表す型を定義します。
//
// | 温度の単位 | `unit` | ほかのプロパティ |
// | --- | --- | --- |
// | 摂氏 | `"C"` | 気温 `value: number` |
// | 華氏 | `"F"` | 気温 `value: number` |
//
// **条件**
//
// - `type` と `|` を使い、判別可能なユニオン型を定義する
//
// ## 2. `toCelsius`
//
// 気温を摂氏にそろえ、四捨五入して小数第1位までの値を返します。
//
// ```ts
// toCelsius(reading: Reading): number
// ```
//
// | `unit` | 四捨五入する前の値 |
// | --- | --- |
// | `"C"` | `value` |
// | `"F"` | （`value` − `32`）× `5` ÷ `9` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// toCelsius({ unit: "F", value: 212 })
// → 100
// ```
//
// ```ts
// toCelsius({ unit: "F", value: 100 })
// → 37.8
// ```
//
// ```ts
// toCelsius({ unit: "C", value: 37.76 })
// → 37.8
// ```
//
// ```ts
// toCelsius({ unit: "C", value: 37.7 })
// → 37.7
// ```
//
// ## 3. `temperatureAlerts`
//
// 測定件数、最高気温、しきい値以上だった測定の位置をまとめて返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// temperatureAlerts(
//   history: readonly (Reading | null)[],
//   threshold: number,
// ): {
//   count: number;
//   max: number | null;
//   alerts: number[];
// }
// ```
//
// | 返す値 | 入れるもの |
// | --- | --- |
// | `count` | 測定した件数 |
// | `max` | 最高気温。測定が1件もなければ `null` |
// | `alerts` | `threshold` 以上だった測定の位置を、元の順に並べた配列 |
//
// - 測定なし（`null`）は除きます。
// - 比較には、`toCelsius` で摂氏にそろえて丸めた値を使います。
// - 位置は元の配列の先頭を `0` として数えます。
//
// **例**
//
// ```ts
// temperatureAlerts([
//   null,
//   { unit: "F", value: 100 },
//   { unit: "C", value: 37.76 },
//   { unit: "C", value: 37.7 },
// ], 37.8)
// → { count: 3, max: 37.8, alerts: [1, 2] }
// ```
//
// 復習 問7、問11、問15、01章Q04問20、03章Q01問20、03章Q02問14、03章Q03問13

// ここに型 Reading と関数 toCelsius を書く
