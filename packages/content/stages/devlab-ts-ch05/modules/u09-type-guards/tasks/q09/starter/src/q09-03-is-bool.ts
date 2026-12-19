// 問3 【型ガード】真偽値か。戻り値の型は value is boolean
//
// 入力: value（unknown）
// 出力: 真偽値。value が真偽値（true か false）なら true、そうでなければ false
// 例:
//   isBool(false) → true
//   isBool(0) → false
// 条件:
//   - 戻り値の型は型述語（value is …）にする
//   - 引数に型注釈を付ける
//   - any は使わない
//
// 復習　問1、問2、04章Q06問4

export function isBool() {}
