// 問9 文字列が用意された状態名に一致するか調べる
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// 定数 STATUSES は定義済み。
//
// isStatus
//   引数: text（string）
//   戻り値: boolean
//     text が STATUSES のどれかと完全に一致する → true
//     それ以外 → false
//   条件:
//     - STATUSES.some で調べる
//     - 大文字・小文字や前後の空白はそのまま比べる
//   補足: STATUSES.includes の引数には状態名のリテラル型が必要
//   例: isStatus("doing") → true
//   例: isStatus(" done") → false
//
// 復習 問1、問3、03章Q02問2

export const STATUSES = ["todo", "doing", "done"] as const;

export function isStatus() {}
