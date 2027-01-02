// 問8 2つの条件を満たすか調べる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. both
//   引数: a（boolean）
//   引数: b（boolean）
//   戻り値: boolean
//     2つとも true → true
//     それ以外 → false
//   補足: 判定式の結果は return の1行で返せる
//   例: both(true, false) → false
//   例: both(true, true) → true
//
// 2. canAttend
//   引数: age（number）※ 年齢
//   引数: consent（boolean）※ 保護者の同意があれば true
//   戻り値: boolean
//     13歳以上19歳以下で、保護者の同意がある → true
//     それ以外 → false
//   条件: 年齢の判定と保護者の同意を both に渡す
//   例: canAttend(13, true) → true
//   例: canAttend(12, true) → false
//
// 復習 問4、問7、01章Q02問19

export function both() {}
