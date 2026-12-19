// 問8 Date なら「2026-12-01」（toISOString の先頭10文字）、それ以外は "日付ではありません"
//     例: dateText(new Date("2026-12-01T09:00:00Z")) → "2026-12-01"
// 引数と戻り値に型注釈を付けます。
// instanceof Date で Date かどうかを確かめます。
// 無効な日時も「日付ではありません」です。getTime() が NaN かどうかで判別できます。
//
// 復習　問5、問7、03章Q03問20

export function dateText() {}
