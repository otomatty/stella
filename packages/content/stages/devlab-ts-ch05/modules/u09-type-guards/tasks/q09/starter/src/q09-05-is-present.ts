// 問5 【型ガード】string | null を受け取り、null でないか。戻り値の型は value is string
//
// 入力: value（string | null）
// 出力: 真偽値。value が null でなければ true、null なら false
// 例:
//   isPresent("a") → true
//   isPresent(null) → false
// 条件:
//   - 戻り値の型は型述語（value is …）にする
//   - 引数に型注釈を付ける
//   - any は使わない
//
// 復習　問1、問3、03章Q03問11

export function isPresent() {}
