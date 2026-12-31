// 問6 割り算の結果か、割れない理由を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// safeDivide
//   引数: a（number）※ 割られる数
//   引数: b（number）※ 割る数
//   戻り値: Result
//     b が 0 → { ok: false, error: "0で割ることはできません" }（a が 0 でも）
//     それ以外 → a ÷ b を value に入れた成功
//   条件: 商が 0 や負の小数でもそのまま返す
//   例: safeDivide(0, 0) → { ok: false, error: "0で割ることはできません" }
//   例: safeDivide(-1, 2) → { ok: true, value: -0.5 }
//
// 復習 問1、問2、01章Q06問1

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function safeDivide() {}
