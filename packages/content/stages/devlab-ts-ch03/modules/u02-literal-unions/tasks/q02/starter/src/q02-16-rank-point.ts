// 問16 型 Rank（"gold"、"silver"、"bronze"）を定義して export し、rankPoint(rank: Rank) を書く。
// gold 3、silver 2、bronze 1
//     例: rankPoint("silver") → 2
// 引数と戻り値に型注釈を付ける。
// type と | を使い、リテラル型のユニオンを定義する。
//
// 追加する関数も同じファイルから export します。
// rankTotal(results: readonly (Rank | "欠場")[], options: { double?: boolean }): number
// 欠場を除いて rankPoint の点を足します。double が true のときだけ合計を2倍にします。
// 例　rankTotal(["gold","欠場","bronze"],{double:true}) → 8
//
// 復習　問8、問14、問15、02章Q04問1、03章Q01問17
// ここに型 Rank と関数 rankPoint を書く
