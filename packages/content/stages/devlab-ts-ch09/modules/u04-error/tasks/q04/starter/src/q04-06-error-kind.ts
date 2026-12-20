// 問6 TypeError なら "TypeError"、RangeError なら "RangeError"、SyntaxError なら "SyntaxError"、
// それ以外の Error なら "Error"、Error でなければ "unknown" を返す（instanceof で見分ける）
//     例: errorKind(new RangeError("x")) → "RangeError"
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// kinds(errors: readonly unknown[]): Map<string, number>
// errorKind で種類を調べて、初出順に件数を数えます。
//
// 復習 問1、問2、06章Q04問11、09章Q01問11

export function errorKind() {}
