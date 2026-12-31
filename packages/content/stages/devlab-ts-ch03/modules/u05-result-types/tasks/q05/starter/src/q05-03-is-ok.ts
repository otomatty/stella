// 問3 結果が成功か調べる
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// isOk
//   引数: result（Result）
//   戻り値: boolean
//     ok が true → true（value が 0 でも）
//     ok が false → false（error が空文字でも）
//   例: isOk({ ok: true, value: 0 }) → true
//
// 復習 問1、問2、03章Q04問16

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function isOk() {}
