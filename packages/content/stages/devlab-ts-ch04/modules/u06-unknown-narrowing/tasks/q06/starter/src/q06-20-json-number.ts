// 問20 JSON.parse(text) の結果が数値ならそれを、そうでなければ null を返す。JSON として読めなくても null
//     例: jsonNumber("42") → 42
// 引数と戻り値に型注釈を付けます。
// JSON.parse の結果を unknown として受け取り、typeof で数値か確かめます。
//
// 追加する関数も同じファイルから export します。
// readMetrics(texts: readonly string[]): { sum: number; invalid: number[] }
// 各行の JSON が有限の数なら jsonNumber の値を足します。
// オブジェクトなら value プロパティが有限の数のときだけ加算します。
// 構文エラー、文字列、null、配列などは元の位置（0始まり）を invalid に残して次へ進みます。
// JSON.parse の結果は unknown で受け取ります。
// 例 readMetrics(["0","{",`{"value":3}`,"-2","null"]) → {sum:1,invalid:[1,4]}
//
// 復習 問10、問14、問18、04章Q01問5、04章Q03問11、04章Q04問10、04章Q05問20

export function jsonNumber() {}
