// 問14 結果を表示し、失敗に元の位置の番号を付ける
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// 1. resultText
//   引数: result（Result）
//   戻り値: string
//     ok が true → "成功: " に value をつなぐ（0 も表示）
//     ok が false → "失敗: " に error をつなぐ（空文字でも空白は残す）
//   例: resultText({ ok: false, error: "" }) → "失敗: "
//
// 2. failureLines
//   引数: results（readonly Result[]）
//   戻り値: string[]
//     "2 失敗: 再試行" の形で、失敗だけを入力順に並べた配列
//     失敗がなければ []
//   条件:
//     - 番号は元の配列での位置を1から数えた値
//     - 番号と resultText の結果を半角スペースでつなぐ
//   例: failureLines([{ ok: true, value: 0 }, { ok: false, error: "再試行" }]) → ["2 失敗: 再試行"]
//
// 復習 問5、問9、問12、02章Q05問6、03章Q04問9

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function resultText() {}
