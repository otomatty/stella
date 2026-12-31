// 問4 配列や null を区別して値の種類を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// kindOf
//   引数: value（unknown）
//   戻り値: string
//     null → "null"
//     配列 → "array"
//     それ以外 → typeof の結果
//   条件: Array.isArray と typeof を使う
//   例: kindOf(Object.freeze([])) → "array"
//   例: kindOf(null) → "null"
//
// 復習 問2、問3、03章Q03問11

export function kindOf() {}
