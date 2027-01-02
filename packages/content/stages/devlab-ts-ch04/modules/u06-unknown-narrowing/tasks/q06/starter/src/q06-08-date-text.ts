// 問8 有効な日付を表示用の文字列にする
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// dateText
//   引数: value（unknown）
//   戻り値: string
//     有効な Date → UTC の日付を "2026-12-01" の形にした文字列
//     無効な Date、または Date 以外 → "日付ではありません"
//   条件:
//     - instanceof Date で確かめる
//     - 有効な日付には toISOString の先頭10文字を使う
//   補足: 無効な Date では getTime() が NaN になる
//   例: dateText(new Date("2026-01-01T00:30:00+09:00")) → "2025-12-31"
//   例: dateText(new Date(NaN)) → "日付ではありません"
//
// 復習 問5、問7、03章Q03問20

export function dateText() {}
