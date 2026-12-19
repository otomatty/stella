// 問14 型 Unit（"mm"、"cm"、"m"）を定義して export し、toMillimeters(value: number, unit: Unit) を書く。
// mm に直した値を返す
//     例: toMillimeters(1.5, "m") → 1500
// 引数と戻り値に型注釈を付ける。
// type と | を使い、リテラル型のユニオンを定義する。
//
// 追加する関数も同じファイルから export します。
// totalMm(lengths: readonly { value: number; unit: Unit }[]): number
// 単位が混在する長さを toMillimeters でそろえて合算し、最後に整数へ四捨五入します。
// 例　totalMm([{value:0.5,unit:"m"},{value:1.25,unit:"cm"},{value:4,unit:"mm"}]) → 517
//
// 復習　問8、問12、問13、02章Q01問14、03章Q01問16
// ここに型 Unit と関数 toMillimeters を書く
