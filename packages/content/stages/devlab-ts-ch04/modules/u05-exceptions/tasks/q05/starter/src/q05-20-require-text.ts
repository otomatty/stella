// 問20 前後の空白を取り除いた文字列を返す。空になるなら "空です" の Error を投げる
//     例: requireText("  a ") → "a"
// 引数と戻り値に型注釈を付けます。
// 例外は throw new Error("メッセージ") で投げます。
//
// 追加する関数も同じファイルから export します。
// portBatch(lines: readonly string[], log: string[]): { ports: number[]; errors: string[] }
// 各行を requireText で整え、JSON として読みます。空欄は「空です」、構文エラーは「JSON不正」、
// 数値の port がないときは「portなし」、1〜65535の整数でなければ「範囲外」です。
// catch では例外名を switch で分けます。SyntaxError と RangeError をそれぞれ case で扱い、
// default では受け取った Error の message を使います。
// 失敗は「1行目: 空です」の形で残し、後続も処理します。
// 全行で成功・失敗にかかわらず finally で log の末尾に行番号（1始まりの文字列）を1回ずつ記録します。
// 例 portBatch([" ",`{"port":80}`,"{"],[]) → {ports:[80],errors:["1行目: 空です","3行目: JSON不正"]}
// portBatch は function で宣言し、try と catch、finally を使います。
//
// 復習 問10、問16、問17、04章Q01問5、04章Q02問4、04章Q03問11、04章Q04問10

export function requireText() {}
