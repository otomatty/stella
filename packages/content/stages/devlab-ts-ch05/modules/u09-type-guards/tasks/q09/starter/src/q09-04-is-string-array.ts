// 問4 【型ガード】すべての要素が文字列の配列か。戻り値の型は value is string[]
//
// 入力: value（unknown）
// 出力: 真偽値。value が配列で、すべての要素が文字列なら true、そうでなければ false
// 例:
//   isStringArray(["a", "b"]) → true
//   isStringArray(["a", 1]) → false
//   isStringArray("ab") → false
// 条件:
//   - 戻り値の型は型述語（value is …）にする
//   - 引数に型注釈を付ける
//   - 配列かどうかの判定には Array.isArray を使う
//   - any は使わない
//
// 復習 問1、問2、04章Q06問14

export function isStringArray() {}
