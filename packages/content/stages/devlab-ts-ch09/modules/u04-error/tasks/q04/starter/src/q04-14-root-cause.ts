// 問14 error の cause をたどり、いちばん元の原因を返す（Error でないか、cause を持たないところで止める）
//     例: rootCause(c) → a（c の cause が b、b の cause が a のとき）
// 引数と戻り値に型注釈を付けます。
// エラーの種類は instanceof で見分けます。
// cause が undefined ならそこで止めます。
// 同じ Error に戻ったら、Set で検出して2度目に出会ったインスタンスを返します。
//
// 復習 問2、問9、問13、09章Q02問17

export function rootCause() {}
