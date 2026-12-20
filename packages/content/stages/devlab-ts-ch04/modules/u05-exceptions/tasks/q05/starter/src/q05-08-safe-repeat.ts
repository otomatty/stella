// 問8 text.repeat(times) を返す。times が負などで例外が出たら空の文字列を返す
//     例: safeRepeat("ab", -1) → ""
// 引数と戻り値に型注釈を付けます。
// text.repeat(times) を try-catch で囲みます。
//
// 追加する関数も同じファイルから export します。
// repeatLines(text: string, counts: readonly number[]): string[]
// 各回数について safeRepeat を呼びます。繰り返した結果が空なら、その位置に「空」を入れます。
// 負の回数で失敗しても、後ろの行まで処理してください。回数は整数です。
// 例 repeatLines("ab",[2,-1,0,1]) → ["abab","空","空","ab"]
//
// 復習 問1、問5、01章Q02問4

export function safeRepeat() {}
