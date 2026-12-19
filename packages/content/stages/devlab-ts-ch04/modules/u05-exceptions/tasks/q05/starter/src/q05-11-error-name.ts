// 問11 Error なら name（"Error"、"RangeError" など）、それ以外は "Unknown" を返す
//     例: errorName(new RangeError("x")) → "RangeError"
// 引数と戻り値に型注釈を付けます。
// instanceof Error で Error かどうかを確かめます。
//
// 追加する関数も同じファイルから export します。
// diagnose(error: unknown): string
// errorName を先頭にして Error の場合はメッセージを、それ以外は String で変換した値を続けます。
// 例　diagnose(new RangeError("範囲")) → "RangeError: 範囲"
//
// 復習　問5、問8、問10、03章Q04問16、04章Q01問3

export function errorName() {}
