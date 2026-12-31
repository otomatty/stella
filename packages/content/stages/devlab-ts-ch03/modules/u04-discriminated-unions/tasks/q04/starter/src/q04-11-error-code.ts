// 問11 エラー番号を取り出し、重複のない一覧にする
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Notice 型は定義済み。
//
// 型 Notice
//   type で情報、注意、エラーを見分ける。
//
// 1. errorCode
//   引数: notice（Notice）
//   戻り値: number | undefined
//     type が "error" → code
//     それ以外 → undefined
//   例: errorCode({ type: "error", message: "x", code: 404 }) → 404
//
// 2. uniqueCodes
//   引数: notices（readonly Notice[]）
//   戻り値: number[]
//     エラー番号を最初に現れた順に並べた配列。番号がなければ []
//   条件: errorCode の結果から undefined と2回目以降の同じ番号を除く（0 は残す）
//   例:
//     notices: [
//       { type: "error", message: "a", code: 0 },
//       { type: "warning", level: 4, message: "b" },
//       { type: "error", message: "c", code: 3 },
//       { type: "error", message: "d", code: 0 },
//     ]
//     結果: [0, 3]
//
// 復習 問8、問9、問10、02章Q05問14、03章Q03問12

export type Notice =
  | { type: "info"; message: string }
  | { type: "warning"; message: string; level: number }
  | { type: "error"; message: string; code: number };

export function errorCode() {}
