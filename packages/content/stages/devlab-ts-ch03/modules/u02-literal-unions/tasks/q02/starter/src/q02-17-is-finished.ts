// 問17 取り消していないタスクの完了率を求める
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 TaskStatus
//   "todo"、"doing"、"done" のどれか
//   条件: type と | でリテラル型のユニオンを定義する
//
// 2. isFinished
//   引数: status（TaskStatus）
//   戻り値: boolean
//     status が "done" → true
//     それ以外 → false
//   例: isFinished("done") → true
//
// 3. completion
//   引数: tasks（readonly (TaskStatus | "cancelled")[]）
//   戻り値: number | "未登録"
//     取り消しを除くと0件 → "未登録"
//     それ以外 → 完了数を取り消し以外の件数で割り、百分率にして整数に四捨五入
//   条件: "cancelled" を除いたうえで isFinished を使って完了数を数える
//   例: completion(["done", "cancelled", "doing"]) → 50
//   例: completion(["cancelled"]) → "未登録"
//
// 復習 問7、問12、問16、02章Q04問14、03章Q01問10

// ここから下に書く
