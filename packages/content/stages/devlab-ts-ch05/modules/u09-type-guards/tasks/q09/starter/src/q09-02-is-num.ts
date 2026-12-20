// 問2 【型ガード】数値の型と NaN の判定を分ける
// unknown を受け取る関数を2つ書きます。any は使いません。
// 1. isNum(value) は number 型なら true を返します。戻り値は value is number です。
// NaN や Infinity も number です。
// 2. isUsableNumber(value) を export します。isNum で型を確かめ、さらに Number.isNaN で NaN を除きます。
// 戻り値の型は boolean にします。
// 例 isNum(NaN) → true、isUsableNumber(NaN) → false、isUsableNumber(0) → true
// NaN を除く条件まで型ガードに含めると、false の側にも数値があることを表せません。

export function isNum() {}
