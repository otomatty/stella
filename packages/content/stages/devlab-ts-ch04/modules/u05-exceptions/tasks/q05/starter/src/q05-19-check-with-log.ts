// 問19 JSON として読めれば true、読めなければ false を返す。
// どちらの場合も、finally で log の末尾に "checked" を足す
//     例: checkWithLog([], "1") → true（log は ["checked"]）
// 引数と戻り値に型注釈を付けます。
// JSON.parse を try-catch で囲みます。
//
// 追加する関数も同じファイルから export します。
// inspectUntilBad(log: string[], texts: readonly string[]): number
// checkWithLog で先頭から順に調べ、最初の失敗で打ち切ります。空白だけの行は記録せず飛ばします。
// 成功した行数を返し、検査した行は失敗した1行も含めて1回ずつ記録します。もとの記録を残してください。
// 例 inspectUntilBad([],["0","false"]) → 2
// checkWithLog は function で宣言し、try と catch、finally を使います。
//
// 復習 問5、問10、問17、04章Q03問15、04章Q04問11

export function checkWithLog() {}
