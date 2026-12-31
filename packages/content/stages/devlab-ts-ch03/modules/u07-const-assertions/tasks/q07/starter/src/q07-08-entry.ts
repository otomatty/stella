// 問8 プロパティ名と既定の件数を定数にまとめて使う
// 定数を1つ、関数を1つ書く。どちらも export する。
//
// 1. 定数 ENTRY
//   値: ["key", 1]
//   型: readonly ["key", 1]
//   条件: 宣言に as const を付ける
//
// 2. recordOf
//   引数: count（number | undefined） ※ 指定された件数
//   戻り値: { key: number }
//     key → count が数値ならその値（0も含む）。undefined なら ENTRY の2番目の値
//   条件: ENTRY を分割代入し、最初の値をプロパティ名に使う
//   例: recordOf(undefined) → { key: 1 }
//   例: recordOf(0) → { key: 0 }
//
// 復習 問1、問7、02章Q06問17、02章Q08問3

// ここから下に書く
