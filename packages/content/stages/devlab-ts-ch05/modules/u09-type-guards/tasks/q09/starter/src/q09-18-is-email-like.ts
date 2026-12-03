// 問18 【型ガード】「@」を含む文字列か。戻り値の型は value is string
//
// 入力: value（unknown）
// 出力: 真偽値。value が文字列で、かつ「@」を含めば true、そうでなければ false
// 例:
//   isEmailLike("a@example.com") → true
//   isEmailLike("example.com") → false
//   isEmailLike(1) → false
// 条件:
//   - 戻り値の型は型述語（value is …）にする
//   - 引数に型注釈を付ける
//   - any は使わない

export function isEmailLike() {}
