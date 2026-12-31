// 問4 HTTP のステータスコードを短い文に変える
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// httpMessage
//   引数: code（number）※ HTTP のステータスコード
//   戻り値: string
//     200 → "OK"
//     201 → "Created"
//     404 → "Not Found"
//     500 → "Internal Server Error"
//     それ以外 → "Unknown"
//   条件:
//     - function で宣言する
//     - 引数を switch で2つ以上の case に分ける
//     - どの case にも当てはまらない値は default で扱う
//   例: httpMessage(404) → "Not Found"
//   例: httpMessage(403) → "Unknown"
//
// 復習 問1、問2、01章Q07問7

export function httpMessage() {}
