// 問2 【型ガード】NaN でない数値か。戻り値の型は value is number
//
// 入力: value（unknown）
// 出力: 真偽値。value が数値で、かつ NaN でなければ true、そうでなければ false
// 例:
//   isNum(1) → true
//   isNum(NaN) → false
//   isNum("1") → false
// 条件:
//   - 戻り値の型は型述語（value is …）にする
//   - 引数に型注釈を付ける
//   - NaN の判定には Number.isNaN を使う
//   - any は使わない

export function isNum() {}
