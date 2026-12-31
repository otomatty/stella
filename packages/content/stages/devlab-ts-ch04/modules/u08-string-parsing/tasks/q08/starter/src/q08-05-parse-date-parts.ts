// 問5 日付の文字列から年・月・日を取り出す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// parseDateParts
//   引数: text（string）※ "2026-12-01" のように年・月・日を "-" でつないだ文字列
//   戻り値: [number, number, number]
//     3項目がすべて整数 → [年, 月, 日]
//     形式が不正 → "日付ではありません: <text>" の Error を投げる
//   条件:
//     - split で区切る
//     - 各項目は半角数字1文字以上。実在する日付かの確認は不要
//     - Number で変換し、Number.isInteger で整数か確かめる
//     - <text> には元の text を入れる
//   例: parseDateParts("2025-1-2") → [2025, 1, 2]
//
// 復習 問1、問4、02章Q06問11

export function parseDateParts() {}
