// 問16 JSON の文字列から port（数値）を取り出す。
// JSON として読めないか、port が数値でなければ "port がありません" の Error を投げる
//     例: readPort('{"port":8080}') → 8080
// 引数と戻り値に型注釈を付けます。
// 例外は throw new Error("メッセージ") で投げます。
// JSON.parse を try-catch で囲みます。
//
// 追加する関数も同じファイルから export します。
// checkedPort(json: string): number
// readPort で読み、数値が1〜65535の整数でなければ RangeError です。読み取り時の Error と区別してください。
// 例　checkedPort(`{"port":1}`) → 1
//
// 復習　問5、問13、問14、03章Q01問15、04章Q01問5

export function readPort() {}
