// 問17 最も高いレベルが最初に現れる位置を探す
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Level
//   1、2、3、"max" のどれか
//
// 2. levelValue
//   引数: level（Level）
//   戻り値: number
//     level が "max" → 10
//     level が数値 → そのまま
//   条件: "max" と === で比べて場合を分ける
//   例: levelValue("max") → 10
//
// 3. hardest
//   引数: levels（readonly Level[]）
//   戻り値: [number, Level] | "なし"
//     levels が空 → "なし"
//     それ以外 → [最初の最大値の位置（0始まり）, その位置の元の Level]
//   条件: 大小を比べるときは levelValue の結果を使う
//   例: hardest([1, "max", 3, "max"]) → [1, "max"]
//
// 復習 問12、問14、問16、02章Q04問12、02章Q06問20

// ここから下に書く
