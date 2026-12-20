// 問10 単位 "mm"、"cm"、"m"、"km" が何メートルかを返す。0.001、0.01、1、1000
//     例: metersPer("km") → 1000
// 引数と戻り値に型注釈を付けます。
// switch 文で分けます。
//
// 追加する関数も同じファイルから export します。
// routeMeters(parts: readonly { amount: number; unit: "mm" | "cm" | "m" | "km" }[]): number
// metersPer を使って区間ごとの距離をメートルに直して合計します。負の距離があれば Error です。
// 例 routeMeters([{amount:1,unit:"km"},{amount:60,unit:"cm"},{amount:200,unit:"mm"}]) → 1000.8
// metersPer は function で宣言し、引数を switch で2つ以上の case に分けてください。
//
// 復習 問3、問9、03章Q02問14、04章Q01問1

export function metersPer() {}
