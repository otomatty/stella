// 問5 数値が指定のレベルのいずれかと一致するか調べる
// 定数を1つ、関数を1つ書く。どちらも export する。
//
// 1. 定数 LEVELS
//   値: [1, 2, 3]
//   型: readonly [1, 2, 3]
//   条件: 宣言に as const を付ける
//
// 2. isLevel
//   引数: value（number）
//   戻り値: boolean
//     value が LEVELS のどれかと一致する → true
//     それ以外 → false
//   補足: 配列の some で要素を1件ずつ比べられる
//   例: isLevel(1) → true
//   例: isLevel(2.5) → false
//
// 復習 問1、問3、03章Q01問17

// ここから下に書く
