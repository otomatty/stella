// 問18 同じ利用者を指す ID を1件にまとめる
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 UserId
//   文字列、または数値
//
// 2. sameUser
//   引数: a（UserId）
//   引数: b（UserId）
//   戻り値: boolean
//     文字列にした a と b が同じ → true
//     それ以外 → false
//   例: sameUser(7, "7") → true
//   例: sameUser(7, "07") → false
//
// 3. distinctIds
//   引数: ids（readonly UserId[]）
//   戻り値: UserId[]
//     重複を除いた ID の配列（最初に出た順）。空の配列なら []
//   条件:
//     - sameUser が true になる ID を重複とみなす
//     - 最初に出た ID の型と値をそのまま残す
//     - 入力の配列は変更しない
//   例: distinctIds(Object.freeze([7, "7", "07", 8, "8"])) → [7, "07", 8]
//   （図は Web の問題ページにあります）
//
// 復習 問5、問8、問17、02章Q04問9、02章Q05問14

// ここから下に書く
