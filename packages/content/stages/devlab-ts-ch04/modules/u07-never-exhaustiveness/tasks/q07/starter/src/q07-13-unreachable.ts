// 問13 前提を満たさなければ処理を中断する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. unreachable
//   引数: なし
//   戻り値: never
//     呼ばれたら → "ここには来ないはずです" の Error を投げる
//   条件: throw new Error(...) の形で投げる
//   例: unreachable() → Error "ここには来ないはずです" を投げる
//
// 2. assertRatio
//   引数: a（unknown）
//   引数: b（unknown）
//   戻り値: number
//     a と b が数値で、b が 0 以外 → a ÷ b
//     それ以外 → "ここには来ないはずです" の Error を投げる
//   条件: エラーを投げるときは unreachable を使う
//   例: assertRatio(4, 2) → 2
//   例: assertRatio(1, 0) → Error "ここには来ないはずです" を投げる
//
// 復習 問4、問11、問12、04章Q05問2、04章Q06問6

export function unreachable() {}
