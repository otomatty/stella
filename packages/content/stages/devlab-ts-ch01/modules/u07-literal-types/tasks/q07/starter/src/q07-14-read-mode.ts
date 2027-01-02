// 問14 設定の文字列を検査して表示モードを返す
// 次の関数を function で宣言する。
// 引数と戻り値に型注釈を付ける。
//
// readMode
//   引数: text（string）※ 設定の文字列
//   引数: night（boolean）※ 夜は true、昼は false
//   戻り値: "light" | "dark" | "invalid"
//     text が "light" → "light"
//     text が "dark" → "dark"
//     text が "auto" で夜 → "dark"
//     text が "auto" で昼 → "light"
//     それ以外 → "invalid"
//   条件: text の前後の空白と英字の大文字・小文字の違いは無視する
//   例: readMode(" AuTo ", true) → "dark"
//   例: readMode(" ab ", true) → "invalid"
//
// 復習 問1、問8、問11、01章Q05問9

export function readMode() {}
