// 問16 順位を点数に換算して合計する
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Rank
//   "gold"、"silver"、"bronze" のどれか
//   条件: type と | でリテラル型のユニオンを定義する
//
// 2. rankPoint
//   引数: rank（Rank）
//   戻り値: number
//     rank が "gold" → 3
//     rank が "silver" → 2
//     rank が "bronze" → 1
//   例: rankPoint("silver") → 2
//
// 3. rankTotal
//   引数: results（readonly (Rank | "欠場")[]）
//   引数: options（{ double?: boolean }）※ double が true のときだけ2倍
//   戻り値: number
//     double が true → 合計の2倍
//     double が false か省略されている → 合計
//   条件: "欠場" を除き、残りを rankPoint で点にして足す。残りがなければ合計は 0
//   例: rankTotal(["gold", "欠場", "bronze"], { double: true }) → 8
//   例: rankTotal(["silver", "silver"], {}) → 4
//
// 復習 問8、問14、問15、02章Q04問1、03章Q01問17

// ここから下に書く
