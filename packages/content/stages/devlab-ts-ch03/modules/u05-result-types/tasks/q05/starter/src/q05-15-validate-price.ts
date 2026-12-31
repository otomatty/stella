// 問15 価格と個数を確かめ、小計を求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// 1. validatePrice
//   引数: price（number）
//   戻り値: Result
//     負の数 → { ok: false, error: "価格は0以上にしてください" }
//     整数でない → { ok: false, error: "価格は整数にしてください" }
//     それ以外 → price を value に入れた成功
//   条件: 上から順に確かめる
//   例: validatePrice(-1) → { ok: false, error: "価格は0以上にしてください" }
//
// 2. lineTotal
//   引数: price（number）※ 単価
//   引数: quantity（number）※ 個数
//   戻り値: Result
//     validatePrice が失敗 → その結果をそのまま返す
//     quantity が 0 以下か整数でない → { ok: false, error: "個数エラー" }
//     それ以外 → 単価 × 個数を value に入れた成功
//   条件: 上から順に確かめる
//   例: lineTotal(-1, 0) → { ok: false, error: "価格は0以上にしてください" }
//   例: lineTotal(0, 2) → { ok: true, value: 0 }
//
// 復習 問8、問10、問12、02章Q01問9、03章Q04問16

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function validatePrice() {}
