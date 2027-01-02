// 問12 有限の数かを調べ、平方根を返す
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. isFiniteNumber
//   引数: n（number）
//   戻り値: boolean
//     n が NaN、Infinity、-Infinity のいずれか → false
//     それ以外（0や Number.MAX_VALUE も含む） → true
//   補足: Number.isFinite が使える
//   例: isFiniteNumber(1.5) → true
//   例: isFiniteNumber(-Infinity) → false
//
// 2. usableRoot
//   引数: n（number）
//   戻り値: number | undefined
//     n が有限で0以上 → n の平方根
//     n が負か有限でない → undefined（Error は投げない）
//   条件: 有限かどうかは isFiniteNumber で調べる
//   例: usableRoot(25) → 5
//   例: usableRoot(Infinity) → undefined
//
// 復習 問4、問8、問11、01章Q03問12

export function isFiniteNumber() {}
