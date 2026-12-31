// 問16 JSON からポート番号を取り出し、範囲を確かめる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. readPort
//   引数: json（string）
//   戻り値: number
//     JSON が読めて port が数値 → port
//     JSON が読めない、または数値の port がない → "port がありません" の Error を投げる
//   条件: JSON.parse を try-catch で囲む
//   補足: 例外は throw new Error("メッセージ") で投げる
//   例: readPort('{"port":8080}') → 8080
//   例: readPort('{"port":"8080"}') → Error "port がありません" を投げる
//
// 2. checkedPort
//   引数: json（string）
//   戻り値: number
//     読み取れない → readPort が投げた "port がありません" の Error がそのまま伝わる
//     読み取れた値が 1〜65535 の整数 → その値
//     読み取れた値が範囲外か整数でない → RangeError を投げる（メッセージは自由）
//   条件: readPort で読み取る
//   例: checkedPort('{"port":65535}') → 65535
//   例: checkedPort('{"port":1.5}') → RangeError を投げる
//
// 復習 問5、問13、問14、03章Q01問15、04章Q01問5

export function readPort() {}
