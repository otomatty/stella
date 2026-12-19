// 問9 decodeURIComponent(text) を返す。例外が出たら fallback を返す
//     例: decodeOr("%E3%81%82", "?") → "あ"
// 引数と戻り値に型注釈を付けます。
// decodeURIComponent(text) を try-catch で囲みます。
//
// 追加する関数も同じファイルから export します。
// decodePath(parts: readonly string[]): string
// decodeOr の失敗は "?" に置き換え、元から空文字だった部分だけを除いて / でつなぎます。
// 例　decodePath(["a","","%","b%20c"]) → "a/?/b c"
//
// 復習　問7、問8、01章Q05問9、04章Q03問9

export function decodeOr() {}
