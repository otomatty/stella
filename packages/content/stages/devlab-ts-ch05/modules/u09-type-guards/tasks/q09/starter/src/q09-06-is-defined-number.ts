// 問6 【型ガード】number | undefined を受け取り、undefined でないか。戻り値の型は value is number
//
// 入力: value（number | undefined）
// 出力: 真偽値。value が undefined でなければ true、undefined なら false（0 は true）
// 例:
//   isDefinedNumber(0) → true
//   isDefinedNumber(undefined) → false
// 条件:
//   - 戻り値の型は型述語（value is …）にする
//   - 引数に型注釈を付ける
//   - any は使わない
//
// 復習　問2、問5、03章Q03問16

export function isDefinedNumber() {}
