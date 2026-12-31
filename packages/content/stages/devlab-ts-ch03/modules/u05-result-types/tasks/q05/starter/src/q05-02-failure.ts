// 問2 メッセージを失敗の結果に包む
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// failure
//   引数: error（string）
//   戻り値: Result
//     ok → false
//     error → 引数の error（空文字もそのまま）
//   例: failure("") → { ok: false, error: "" }

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function failure() {}
