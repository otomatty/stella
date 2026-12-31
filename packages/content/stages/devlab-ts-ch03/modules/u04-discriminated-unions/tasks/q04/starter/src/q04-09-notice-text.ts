// 問9 お知らせに種類ごとの見出しを付ける
// 次の関数を書く。引数と戻り値に型注釈を付ける。Notice 型は定義済み。
//
// 型 Notice
//   type で情報、注意、エラーを見分ける。
//
// noticeText
//   引数: notice（Notice）
//   戻り値: string
//     type が "info" → "[情報] 更新しました" の形
//     type が "warning" → "[注意Lv2] 容量が少ない" の形。数字は level
//     type が "error" → "[エラー500] 失敗" の形。数字は code
//   条件: 見出しと message の間に半角スペースを1つ入れる
//   例: noticeText({ type: "warning", level: 3, message: "確認" }) → "[注意Lv3] 確認"
//
// 復習 問2、問6、03章Q01問7

export type Notice =
  | { type: "info"; message: string }
  | { type: "warning"; message: string; level: number }
  | { type: "error"; message: string; code: number };

export function noticeText() {}
