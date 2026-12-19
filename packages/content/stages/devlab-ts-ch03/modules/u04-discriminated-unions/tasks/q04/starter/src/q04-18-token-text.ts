// 問18 型 Token（{ type: "number"; value } か { type: "plus" } か { type: "minus" }）を定義して export
// し、tokenText(token: Token) を書く。number は数字、plus は "+"、minus は "-"
//     例: tokenText({ type: "plus" }) → "+"
// 引数と戻り値に型注釈を付ける。
// type と | を使い、判別可能なユニオン型を定義する。
//
// 追加する関数も同じファイルから export します。
// expression(tokens: readonly Token[]): string | null
// 数値、演算子、数値、…と交互に並び、最後も数値なら tokenText を半角空白でつなぎます。数値1個は有効。
// 空、連続した数値、先頭や末尾または連続する演算子は null です。
// 例　expression([{type:"number",value:0},{type:"minus"},{type:"number",value:2}]) → "0 - 2"
//
// 復習　問6、問9、問11、03章Q01問3、03章Q03問18
// ここに型 Token と関数 tokenText を書く
