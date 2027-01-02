// 問10 { name?, email? } の両方がそろっていれば true
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// isComplete
//   引数: profile（{ name?: string; email?: string }）
//   戻り値: boolean
//     name と email が両方とも文字列（空の文字列も含む） → true
//     片方でも undefined → false
//   条件: undefined と比較して調べる
//   例: isComplete({ name: "山田" }) → false
//   例: isComplete({ name: "", email: "" }) → true
//
// 復習 問2、問3、01章Q06問8

export function isComplete() {}
