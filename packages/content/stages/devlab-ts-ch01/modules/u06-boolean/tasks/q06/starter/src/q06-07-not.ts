// 問7 真偽値を逆にし、同伴者が必要か調べる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. not
//   引数: value（boolean）
//   戻り値: boolean
//     value が true → false
//     value が false → true
//   補足: 判定式の結果は return の1行で返せる
//   例: not(true) → false
//   例: not(false) → true
//
// 2. needsGuardian
//   引数: age（number）※ 年齢
//   引数: accompanied（boolean）※ 同伴者がいれば true
//   戻り値: boolean
//     18歳未満で同伴者がいない → true
//     18歳以上か、同伴者がいる → false
//   条件: 同伴者がいないかどうかの判定に not を使う
//   例: needsGuardian(17, false) → true
//   例: needsGuardian(18, false) → false
//
// 復習 問1、01章Q02問3

export function not() {}
