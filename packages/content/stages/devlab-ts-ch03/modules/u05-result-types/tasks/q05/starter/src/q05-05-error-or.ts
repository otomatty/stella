// 問5 失敗のメッセージを取り出し、成功なら予備の文字列を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// errorOr
//   引数: result（Result）
//   引数: fallback（string）※ 成功時に使う文字列
//   戻り値: string
//     ok が false → error（空文字もそのまま）
//     ok が true → fallback（value が 0 でも）
//   例: errorOr({ ok: false, error: "" }, "予備") → ""
//
// 復習 問3、問4、03章Q03問14

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function errorOr() {}
