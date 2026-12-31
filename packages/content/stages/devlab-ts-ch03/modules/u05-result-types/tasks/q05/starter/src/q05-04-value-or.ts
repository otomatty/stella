// 問4 成功した数値を取り出し、失敗なら予備の値を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// valueOr
//   引数: result（Result）
//   引数: fallback（number）※ 失敗時に使う値
//   戻り値: number
//     ok が true → value（0 もそのまま）
//     ok が false → fallback（error が空文字でも）
//   例: valueOr({ ok: true, value: 0 }, 99) → 0
//
// 復習 問2、問3、03章Q03問3

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function valueOr() {}
